import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { resolve, relative } from "node:path";
import { test } from "node:test";
import * as ts from "typescript/unstable/ast";
import { API } from "typescript/unstable/sync";
import { roles } from "./color-roles.mjs";

const literal =
	/#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})\b|\b(?:rgba?|hsla?|hwb|(?:ok)?l(?:ab|ch)|color(?:-mix)?|light-dark)\s*\(/i;
const colorProperty =
	/(?:color$|^(?:background|fill|stroke|caret|outline|border|boxShadow|textShadow)$)/i;
const keyword = /^(?:inherit|currentColor|none|transparent|initial|unset)$/i;

function inspect(file, source) {
	const errors = [];
	const aliasFile = file.endsWith(".colors.stylex.ts");
	const imports = new Set();
	let groups = 0;
	function report(node, reason) {
		const { line } = source.getLineAndCharacterOfPosition(node.getStart());
		errors.push(`${relative(process.cwd(), file)}:${line + 1} ${reason}`);
	}
	for (const statement of source.statements) {
		if (!ts.isImportDeclaration(statement)) continue;
		if (!/(?:^|\/)tokens\.stylex(?:\.[cm]?[jt]s)?$/.test(statement.moduleSpecifier.text)) continue;
		for (const binding of statement.importClause?.namedBindings?.elements ?? []) {
			if ((binding.propertyName ?? binding.name).text === "colors") imports.add(binding.name.text);
		}
	}
	function roleName(ref) {
		if (
			ts.isPropertyAccessExpression(ref) &&
			ts.isIdentifier(ref.expression) &&
			imports.has(ref.expression.text)
		)
			return ref.name.text;
		return undefined;
	}
	function checkPair(node) {
		let foreground, background;
		for (const entry of node.properties) {
			if (!ts.isPropertyAssignment(entry)) continue;
			if (entry.name.text === "color") foreground = roleName(entry.initializer);
			if (entry.name.text === "backgroundColor") background = roleName(entry.initializer);
		}
		if (foreground && background && !roles[foreground]?.on?.includes(background))
			report(
				node,
				`No approved pair for ${foreground} on ${background}. Run pnpm color ${background}.`,
			);
	}
	function checkAliases(node) {
		groups++;
		const entries = node.arguments[0];
		if (!entries || !ts.isObjectLiteralExpression(entries) || !entries.properties.length) {
			report(node, "Define component aliases as an object of semantic references.");
			return;
		}
		for (const entry of entries.properties) {
			if (!ts.isPropertyAssignment(entry) || !Object.hasOwn(roles, roleName(entry.initializer)))
				report(entry, "Component aliases must reference colors.<role> directly.");
		}
	}

	function visit(node, property) {
		if (ts.isObjectLiteralExpression(node) && !aliasFile) checkPair(node);
		if (ts.isConditionalExpression(node)) {
			visit(node.condition);
			visit(node.whenTrue, property);
			visit(node.whenFalse, property);
			return;
		}
		if (ts.isPropertyAssignment(node) || ts.isJsxAttribute(node)) {
			const key = node.name.text;
			if (key === "opacity" || colorProperty.test(key)) property = key;
			if (node.initializer) visit(node.initializer, property);
			return;
		}
		if (
			aliasFile &&
			ts.isCallExpression(node) &&
			(node.expression.name?.text ?? node.expression.text) === "defineVars"
		) {
			checkAliases(node);
		}
		if (ts.isStringLiteral(node) || ts.isTemplateLiteralToken(node)) {
			const value = node.text;
			if (/(?:^|\/)palette\.stylex(?:\.[cm]?[jt]s)?$/.test(value)) {
				report(node, "Import colors from tokens.stylex instead of the base palette.");
			} else if (
				literal.test(value) &&
				(property || !/^#[\da-f]+$/i.test(value) || !ts.isJsxAttribute(node.parent))
			) {
				report(node, "Use a semantic color instead of a color literal or mix.");
			} else if (
				property &&
				/(?:color$|^(?:background|fill|stroke)$)/i.test(property) &&
				value &&
				!keyword.test(value)
			) {
				report(node, "Use a semantic color for " + property + ".");
			}
		}
		if (
			property === "opacity" &&
			(ts.isNumericLiteral(node) || ts.isStringLiteral(node)) &&
			![0, 1].includes(Number(node.text))
		) {
			report(node, "Use a defined state instead of a fractional opacity.");
		}
		node.forEachChild((child) => visit(child, property));
	}
	visit(source);
	if (aliasFile && !groups) report(source, "Expected a StyleX component color group.");
	return errors;
}

// Parse real TS/TSX syntax, including JSX, comments and nested pseudo-selectors.
// The virtual files below exercise the same compiler path as the source files.
function checkFiles(files, fixtures = {}) {
	const api = new API({
		fs: {
			fileExists: (file) => (Object.hasOwn(fixtures, file) ? true : undefined),
			readFile: (file) => fixtures[file],
		},
	});
	try {
		const snapshot = api.updateSnapshot({ openFiles: files });
		return files.flatMap((file) => {
			const source = snapshot.getDefaultProjectForFile(file).program.getSourceFile(file);
			return inspect(file, source);
		});
	} finally {
		api.close();
	}
}

test("components and local color aliases use the semantic layer", () => {
	const files = globSync("src/**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}", {
		exclude: ["src/tokens/palette.stylex.ts", "src/tokens/tokens.stylex.ts"],
	});
	const errors = files.length ? checkFiles(files.map((file) => resolve(file))) : [];
	for (const file of globSync("src/**/*.css")) {
		const css = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
		for (const declaration of css.split(/[;{}]/)) {
			if (declaration.includes(":") && literal.test(declaration))
				errors.push(file + " contains a literal color.");
			const opacity = declaration.match(/^\s*opacity\s*:\s*([\d.]+)(%?)/i);
			if (opacity && ![0, opacity[2] ? 100 : 1].includes(Number(opacity[1])))
				errors.push(file + " contains a fractional opacity.");
		}
	}
	assert.deepEqual(errors, []);
});

test("color checks accept semantic aliases and reject direct palette use, literals and opacity", () => {
	const header =
		'import * as stylex from "@stylexjs/stylex"; import { colors as c } from "@frontendista/design-system/tokens.stylex";';
	const valid = resolve("examples", "button.colors.stylex.ts");
	const invalid = resolve("examples", "alert.colors.stylex.ts");
	const component = resolve("examples", "input.tsx");
	const cases = {
		[valid]:
			header + "export const button = stylex.defineVars({label: c.contentOnFill, fill: c.accent});",
		[invalid]:
			header + "export const alert = stylex.defineVars({label: c.missing, fill: palette.red700});",
		[component]:
			header +
			`
			import {palette as p} from "./palette.stylex.ts";
			// A comment can mention #abc.
			const style = stylex.create({label:{color:c.contentSecondary}, control:{
				backgroundColor:{default:c.surface,":hover":"#ff00ff"},
				borderColor:"red",opacity:0.6
			}});
			const icon=<svg fill="oklch(0.7 0.1 40)" />;
			const link=<a href="#abc" style={{color: state === "active" ? c.accentContent : c.contentPrimary}} />;
			const notice = {backgroundColor:c.warningSubtle, color:c.warningContent};
			const bad = {backgroundColor:c.warningSubtle, color:c.contentOnFill};
		`,
	};
	const errors = checkFiles(Object.keys(cases), cases);
	assert.equal(errors.filter((line) => line.includes("button.colors")).length, 0);
	assert.equal(errors.filter((line) => line.includes("alert.colors")).length, 2);
	assert.equal(errors.filter((line) => line.includes("input.tsx")).length, 6, errors.join("\n"));
	assert.ok(
		errors.some((line) => line.includes("No approved pair for contentOnFill on warningSubtle")),
	);
});
