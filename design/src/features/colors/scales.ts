import { resolveColor, roles } from "$/lib/colors";

const scales = ["Ink", "Magenta", "Green", "Amber", "Red", "Blue"];
export const steps = [100, 200, 300, 400, 500, 600, 700, 800, 850, 900, 1000];

export const tokens = Object.entries(roles).map(([name, role]) => {
	const { base, pairs, on, purpose, avoid, minimumContrast } = role;
	const dark = typeof base === "string" ? base : base.dark;
	const light = typeof base === "string" ? base : base.light;
	const state =
		role.state === "hover" ? "Hover state." : role.state === "active" ? "Pressed state." : "";
	return {
		name,
		dark: {
			base: dark,
			...resolveColor(dark, "dark"),
		},
		light: {
			base: light,
			...resolveColor(light, "light"),
		},
		pairs: pairs
			? Object.entries(pairs).map(([key, pair]) => [key, pair.minimumContrast] as const)
			: (on ?? []).map((key) => [key, minimumContrast] as const),
		group: pairs ? "Approved foregrounds" : "Approved backgrounds",
		purpose: [purpose, state, avoid].filter(Boolean).join(" "),
	};
});

export const rows = scales.map((scale) => ({
	scale,
	swatches: steps.map((step) => {
		const base = scale.toLowerCase() + step;
		// focusRing and accentContent share one base. Only the content role has an intent.
		const token = tokens.find((entry) => entry.dark.base === base && roles[entry.name]?.intent);
		if (!token) throw new Error(`Missing color role for ${base}`);
		return {
			token,
			label: `${scale} ${step}`,
		};
	}),
}));

const inScale = new Set(rows.flatMap((row) => row.swatches.map(({ token }) => token)));
export const extra = tokens.filter((token) => !inScale.has(token));
