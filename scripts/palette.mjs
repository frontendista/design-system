import { decode, fit, hex, linearRGB, luminance } from "./color-math.mjs";

// OKLCH at 700, before gamut fitting. See DESIGN.md for the design targets.
const seeds = {
	ink: [0.659132, 0.01835, 331.7418],
	magenta: [0.695275, 0.295487, 334.2515],
	green: [0.749196, 0.119499, 154.9123],
	amber: [0.820383, 0.120521, 85.0124],
	red: [0.750616, 0.150167, 26.568],
	blue: [0.750405, 0.089172, 239.7872],
};

function swatch(L, C, h, wide) {
	if (!wide) {
		const css = hex(linearRGB(L, fit(L, C, h, false), h, false));
		return {
			css,
			y: luminance(decode(css)),
		};
	}
	// Round lightness before fitting. Round chroma down to stay inside P3.
	const l = Number(L.toFixed(6));
	const c = Math.floor(fit(l, C, h, true) * 1e6) / 1e6;
	return {
		css: `oklch(${l} ${c} ${h})`,
		y: luminance(linearRGB(l, c, h, true), true),
	};
}

// Each gamut has its own surface luminance. Re-solve the contrast target
// because changing chroma at constant lightness can change luminance.
function solve(dark, surfaceY, ratio, C, h, wide) {
	const target = (surfaceY + 0.05) * (dark ? ratio : 1 / ratio) - 0.05;
	if (!(target >= 0 && target <= 1)) throw new RangeError(`Unreachable contrast ${ratio}`);
	let lo = 0;
	let hi = 1;
	for (let i = 0; i < 24; i++) {
		const L = (lo + hi) / 2;
		const y = luminance(linearRGB(L, fit(L, C, h, wide), h, wide), wide);
		if (y < target) lo = L;
		else hi = L;
	}
	return swatch((lo + hi) / 2, C, h, wide).css;
}

function themeScale(name, dark, wide) {
	const [, baseC, h] = seeds[name];
	const C = wide ? 1.2 * baseC : baseC;
	const ink = name === "ink";
	const start = ink ? (dark ? 0.16 : 1) : dark ? 0.205 : 0.974;
	const interval = ink ? (dark ? 0.05 : -0.037) : dark ? 0.045 : -0.03;
	const surfaces = [0.18, 0.3, 0.42].map((k, i) => swatch(start + i * interval, C * k, h, wide));
	const scale = {
		100: surfaces[0].css,
		200: surfaces[1].css,
		300: surfaces[2].css,
	};
	const match = (ratio, k) => solve(dark, surfaces[2].y, ratio, C * k, h, wide);
	if (ink) scale[350] = match(1.35, 0.5);
	scale[400] = match(3.2, 0.5);
	scale[500] = match(3.8, 0.65);
	scale[600] = match(4.5, 0.8);
	if (ink) scale[650] = match(5.2, 0.85);
	scale[900] = match(ink ? 7 : 5.2, 0.85);
	scale[1000] = match(ink ? 14 : 9, 0.45);
	return scale;
}

function themed(name, dark) {
	const srgb = themeScale(name, dark, false);
	if (name === "ink") return srgb;
	const p3 = themeScale(name, dark, true);
	return Object.fromEntries(
		Object.keys(srgb).map((step) => [
			step,
			{
				srgb: srgb[step],
				p3: p3[step],
			},
		]),
	);
}

export function makePalette() {
	const palette = {
		black: "#000000",
		paper: "#faf8fa",
	};
	for (const [name, [L, C, h]] of Object.entries(seeds)) {
		const dark = themed(name, true);
		const light = themed(name, false);
		const steps = {};
		for (const step of Object.keys(dark))
			steps[step] = {
				dark: dark[step],
				light: light[step],
			};
		for (const [step, delta] of [
			[700, 0],
			[800, 0.055],
			[850, -0.04],
		]) {
			const srgb = swatch(L + delta, C, h, false).css;
			steps[step] =
				name === "ink"
					? srgb
					: {
							srgb,
							p3: swatch(L + delta, C * 1.35, h, true).css,
						};
		}
		for (const [step, value] of Object.entries(steps)) palette[name + step] = value;
	}
	return palette;
}
