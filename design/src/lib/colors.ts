import { colors } from "@frontendista/design-system/tokens.stylex";
import { roles as registry } from "model/color-roles.mjs";
import { makePalette } from "model/palette.mjs";

type Theme = "dark" | "light";
type Swatch = string | { srgb: string; p3: string };
interface Role {
	base: string | Record<Theme, string>;
	purpose: string;
	kind: string;
	intent?: string;
	state?: string;
	states?: Record<string, string>;
	pairs?: Record<string, { kind: string; minimumContrast: number }>;
	on?: string[];
	minimumContrast?: number;
	avoid?: string;
}

// Use the same input as the StyleX generator.
export const roles = registry as Record<string, Role>;
const palette: Record<string, Swatch | Record<Theme, Swatch>> = makePalette();

export function resolveColor(base: string, theme: Theme) {
	const entry = palette[base];
	if (!entry) throw new Error(`Unknown color ${base}`);
	const value = typeof entry !== "string" && "dark" in entry ? entry[theme] : entry;
	return typeof value === "string"
		? {
				srgb: value,
				p3: value,
			}
		: value;
}

// StyleX compiles each role to the name of its CSS variable.
const roleVariables = new Map<string, unknown>(Object.entries(colors));

/** The CSS variable of a semantic role (`colors.<name>`), for example `var(--x1abc)`. */
export function getRoleVariable(name: string) {
	const variable = roleVariables.get(name);
	if (typeof variable !== "string") throw new Error(`Unknown color role ${name}`);
	return variable;
}
