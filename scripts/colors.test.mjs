import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { test } from "node:test";
import { decode, hex, toLab, linearRGB } from "./color-math.mjs";
import { roles } from "./color-roles.mjs";
import { makePalette } from "./palette.mjs";

// Inspect the inputs to StyleX. Return token names for the first group so the
// second group must use references, even when two values happen to be equal.
const hook = registerHooks({
	resolve(specifier, context, next) {
		if (specifier === "@stylexjs/stylex") {
			return {
				shortCircuit: true,
				url: "data:text/javascript,export const defineVars = values => values",
			};
		}
		return next(specifier, context);
	},
});
const { palette } = await import("@frontendista/design-system/palette.stylex");
const raw = { ...palette };
for (const name of Object.keys(palette)) palette[name] = name;
const { colors } = await import("@frontendista/design-system/tokens.stylex");
hook.deregister();

const p3 = "@media (color-gamut: p3)";
const supportsOklch = "@supports (color: oklch(0 0 0))";
const families = {
	ink: "neutral",
	magenta: "accent",
	green: "success",
	amber: "warning",
	red: "danger",
	blue: "info",
};

// `light-dark(<light>, <dark>)` → the value of `theme`. Other values have no theme.
function pickTheme(value, theme) {
	const match = /^light-dark\((.+), (.+)\)$/.exec(value);
	if (!match) return value;
	return theme === "light" ? match[1] : match[2];
}

function resolve(token, theme, gamut) {
	if (typeof token === "string") return pickTheme(token, theme);
	if (gamut === "p3" && token[p3]) {
		assert.equal(token[p3].default, token.default);
		return pickTheme(token[p3][supportsOklch], theme);
	}
	return pickTheme(token.default, theme);
}

test("generated palette matches the model and the six base colors", () => {
	const model = makePalette();
	assert.deepEqual(Object.keys(raw), Object.keys(model));
	for (const [name, value] of Object.entries(model)) {
		for (const theme of ["dark", "light"]) {
			const expected = value[theme] ?? value;
			for (const gamut of ["srgb", "p3"]) {
				assert.equal(resolve(raw[name], theme, gamut), expected[gamut] ?? expected, name);
			}
		}
	}
	assert.equal(raw.black, "#000000");
	assert.equal(raw.magenta700.default, "#ff24e5");
	assert.equal(raw.green700.default, "#6ac48c");
	assert.equal(raw.amber700.default, "#e8be62");
	assert.equal(raw.red700.default, "#ff857a");
	assert.equal(raw.blue700.default, "#78b6e1");
	assert.equal(raw.ink700, "#998e97");
});

test("each role points to its base step", () => {
	const expected = {
		primary: "black",
		background: "light-dark(paper, black)",
		contentOnFill: "black",
		focusRing: "magenta900",
		divider: "ink350",
		contentTertiary: "ink650",
	};
	for (const [hue, role] of Object.entries(families)) {
		const surface = hue === "ink" ? "surface" : role + "Subtle";
		const border = hue === "ink" ? "border" : role + "Border";
		for (const [suffix, offset] of [
			["", 0],
			["Hover", 100],
			["Active", 200],
		]) {
			expected[surface + suffix] = hue + (100 + offset);
			expected[border + suffix] = hue + (400 + offset);
		}
		expected[role] = hue + "700";
		expected[role + "Hover"] = hue + "800";
		expected[role + "Active"] = hue + "850";
		expected[hue === "ink" ? "contentSecondary" : role + "Content"] = hue + "900";
		expected[hue === "ink" ? "contentPrimary" : role + "ContentStrong"] = hue + "1000";
	}
	assert.deepEqual(colors, expected);
});

test("the registry covers every exported role, base token and interaction state", () => {
	assert.deepEqual(Object.keys(colors), Object.keys(roles));
	for (const [name, role] of Object.entries(roles)) {
		assert.ok(role.purpose && role.kind, name);
		const { base, states, kind, on } = role;
		const reference = typeof base === "string" ? base : `light-dark(${base.light}, ${base.dark})`;
		assert.deepEqual(colors[name], reference, name);
		for (const value of typeof base === "string" ? [base] : [base.dark, base.light]) {
			assert.ok(Object.hasOwn(raw, value), `${name} references missing palette.${value}`);
		}
		if (["border", "fill", "surface"].includes(kind) && name !== "background") {
			assert.equal(states[role.state], name);
			for (const state of ["default", "hover", "active"]) {
				const other = roles[states[state]];
				assert.equal(other.state, state);
				assert.equal(other.kind, kind);
				assert.equal(other.intent, role.intent);
				assert.deepEqual(other.states, states);
			}
		}
		if (["content", "indicator", "border"].includes(kind)) {
			assert.ok(on.length > 0, name);
			assert.ok(role.minimumContrast >= (kind === "content" ? 4.5 : 3), name);
			for (const surface of on)
				assert.equal(
					roles[surface]?.pairs?.[name]?.minimumContrast,
					role.minimumContrast,
					`${name} on ${surface}`,
				);
		}
		if (kind === "surface" || kind === "fill") {
			assert.ok(
				Object.values(role.pairs).some((pair) => pair.kind === "content"),
				name,
			);
		}
	}
});

function requirePairs(name, backgrounds, minimum) {
	assert.ok(roles[name].minimumContrast >= minimum, name);
	for (const background of backgrounds)
		assert.ok(roles[name].on.includes(background), `${name} on ${background}`);
}

test("the registry preserves the minimum pairs in the design rules", () => {
	const neutral = ["background", "surface", "surfaceHover", "surfaceActive"];
	requirePairs("contentTertiary", neutral, 4.5);
	requirePairs("focusRing", neutral, 3);
	for (const intent of Object.values(families)) {
		const ink = intent === "neutral";
		const suffixes = ["", "Hover", "Active"];
		const surfaces = ink ? neutral : [...neutral, ...suffixes.map((s) => intent + "Subtle" + s)];
		for (const suffix of suffixes)
			requirePairs((ink ? "border" : intent + "Border") + suffix, surfaces, 3);
		requirePairs(ink ? "contentSecondary" : intent + "Content", surfaces, 4.5);
		requirePairs(ink ? "contentPrimary" : intent + "ContentStrong", surfaces, 7);
		requirePairs(
			"contentOnFill",
			suffixes.map((s) => intent + s),
			4.5,
		);
	}
});

const doc = readFileSync(new URL("../DESIGN.md", import.meta.url), "utf8");

function tableRoles(section) {
	const rows = section.split("\n").filter((line) => line.startsWith("|") && line.includes("`"));
	assert.ok(rows.length > 0);
	return rows.map((row) => [...row.matchAll(/`(\w+)`/g)].map((m) => m[1]));
}

test("the UI guide recommends approved pairs", () => {
	const guide = doc.split("### Choose a color for new UI")[1].split("\n### ")[0];
	const [intents, examples] = guide.split("#### Examples");
	const rows = tableRoles(intents);
	assert.deepEqual(
		rows.map((row) => row.at(-1)),
		Object.values(families),
	);
	for (const [surface, regular, strong, border, fill] of rows) {
		requirePairs(regular, [surface], 4.5);
		requirePairs(strong, [surface], 7);
		requirePairs(border, [surface], 3);
		requirePairs("contentOnFill", [fill], 4.5);
		for (const name of [surface, regular, strong, border]) assert.equal(roles[name].intent, fill);
	}
	for (const [background, foreground, ...parts] of tableRoles(examples)) {
		const example = `${foreground} on ${background}`;
		assert.ok(roles[foreground]?.on?.includes(background), example);
		for (const name of parts) {
			const part = roles[name];
			assert.ok(part, name);
			if (part.kind === "fill") assert.ok(roles[foreground].on.includes(name), example);
			if (part.kind === "content" || part.kind === "border")
				assert.ok(part.on.includes(background), example);
		}
	}
});

test("documented token examples agree with both themes", () => {
	const table = doc.split("### Token hierarchy")[1].split("\n### ")[0];
	const rows = table.split("\n").filter((row) => row.startsWith("|") && row.includes("`colors."));
	assert.ok(rows.length > 0);
	for (const row of rows) {
		const [, , semantic, bases, dark, lightValue] = row
			.split("|")
			.map((cell) => cell.trim().replaceAll("`", ""));
		const name = semantic.slice("colors.".length);
		const base = roles[name].base;
		const names = typeof base === "string" ? [base] : [base.dark, base.light];
		assert.equal(bases, names.map((key) => "palette." + key).join(" / "));
		assert.equal(dark, resolve(raw[names[0]], "dark", "srgb"));
		assert.equal(lightValue, resolve(raw[names.at(-1)], "light", "srgb"));
	}
});

test("Oklab matches the published sRGB red reference", () => {
	const red = decode("#ff0000");
	assert.equal(hex(red), "#ff0000");
	const [L, a, b] = toLab(red);
	assert.ok(Math.hypot(L - 0.627955, a - 0.224863, b - 0.125846) < 0.000002);
});

function measure(value) {
	if (value.startsWith("oklch(")) {
		const [L, C, h] = value.slice(6, -1).split(" ").map(Number);
		const angle = (h * Math.PI) / 180;
		const [r, g, b] = linearRGB(L, C, h, true);
		for (const v of [r, g, b]) assert.ok(v >= 0 && v <= 1, value);
		return {
			hue: h,
			lab: [L, C * Math.cos(angle), C * Math.sin(angle)],
			y: 0.22897456 * r + 0.69173852 * g + 0.07928691 * b,
		};
	}
	assert.match(value, /^#[0-9a-f]{6}$/);
	const rgb = decode(value);
	return {
		lab: toLab(rgb),
		y: 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2],
	};
}

test("all chromatic steps gain chroma in P3 and keep the sRGB hierarchy", () => {
	for (const [name, token] of Object.entries(raw)) {
		for (const theme of ["dark", "light"]) {
			const srgb = resolve(token, theme, "srgb");
			const wide = resolve(token, theme, "p3");
			if (name.startsWith("ink") || name === "black" || name === "paper") {
				assert.equal(srgb, wide);
				continue;
			}
			assert.match(wide, /^oklch\(/);
			const [L, a, b] = measure(srgb).lab;
			const {
				lab: [wideL, wideA, wideB],
				hue,
			} = measure(wide);
			const C = Math.hypot(a, b);
			assert.ok(Math.hypot(wideA, wideB) > C, name);
			const fill = /(?:700|800|850)$/.test(name);
			assert.ok(Math.abs(wideL - L) < (fill ? 0.002 : 0.005), name);
			const angle = Math.atan2(a * wideB - b * wideA, a * wideA + b * wideB);
			// Measure the hue change at equal chroma. Hex rounding can rotate a pale
			// swatch by several degrees while moving it very little in Oklab.
			assert.ok(2 * C * Math.abs(Math.sin(angle / 2)) < 0.002, name);
			if (fill) assert.ok(Math.abs(angle) < Math.PI / 180, name);
			const base = raw[name.replace(/\d+$/, "700")];
			assert.equal(hue, measure(resolve(base, theme, "p3")).hue, name);
		}
	}
});

function resolvedBase(name, theme) {
	return pickTheme(colors[name], theme);
}

for (const theme of ["dark", "light"]) {
	for (const gamut of ["srgb", "p3"]) {
		test(`${theme} / ${gamut} emitted colors meet the contrast and state targets`, () => {
			const sample = {};
			for (const [name, token] of Object.entries(raw)) {
				sample[name] = measure(resolve(token, theme, gamut));
			}

			function check(foreground, backgrounds, minimum) {
				for (const background of backgrounds) {
					const a = sample[foreground].y;
					const b = sample[background].y;
					const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
					assert.ok(ratio >= minimum, `${foreground} on ${background}: ${ratio} < ${minimum}`);
				}
			}

			// Exercise the actual exported alias graph, including theme-specific references.
			for (const [name, role] of Object.entries(roles)) {
				if (role.on)
					check(
						resolvedBase(name, theme),
						role.on.map((key) => resolvedBase(key, theme)),
						role.minimumContrast,
					);
			}
			for (const hue of Object.keys(families)) {
				const groundY = sample[hue + "300"].y;
				for (const [step, target] of [
					[400, 3.2],
					[500, 3.8],
					[600, 4.5],
					[900, hue === "ink" ? 7 : 5.2],
					[1000, hue === "ink" ? 14 : 9],
				]) {
					const ratio = (sample[hue + step].y + 0.05) / (groundY + 0.05);
					const actual = theme === "dark" ? ratio : 1 / ratio;
					assert.ok(Math.abs(actual - target) < 0.06, `${hue}${step} missed target ${target}`);
				}

				for (const [i, j] of [
					[100, 200],
					[200, 300],
					[400, 500],
					[500, 600],
					[700, 800],
					[700, 850],
				]) {
					const from = sample[hue + i].lab;
					const to = sample[hue + j].lab;
					const delta = Math.hypot(...from.map((v, k) => v - to[k]));
					assert.ok(delta >= 0.025, `${hue} ${i}–${j} ΔEOK = ${delta}`);
					const lighter = i === 700 ? j === 800 : theme === "dark";
					assert.ok(lighter ? to[0] > from[0] : to[0] < from[0]);
				}
			}
		});
	}
}
