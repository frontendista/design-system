// D65 Oklab matrices from https://bottosson.github.io/posts/oklab/
// RGB transfer functions and Display P3 primaries from CSS Color 4.
export function decode(value) {
	return value
		.slice(1)
		.match(/../g)
		.map((pair) => {
			const v = Number.parseInt(pair, 16) / 255;
			return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
		});
}

function encode(v) {
	if (!(v >= 0 && v <= 1)) throw new RangeError(`Channel outside gamut: ${v}`);
	return v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
}

export function hex(rgb) {
	return (
		"#" +
		rgb
			.map((v) =>
				Math.round(encode(v) * 255)
					.toString(16)
					.padStart(2, "0"),
			)
			.join("")
	);
}

export function toLab([r, g, b]) {
	const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
	const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
	const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
	return [
		0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
		1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
		0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
	];
}

function fromLab(L, a, b) {
	const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
	return [
		4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
	];
}

function toP3([r, g, b]) {
	return [
		0.82246197 * r + 0.17753803 * g,
		0.0331942 * r + 0.9668058 * g,
		0.01708263 * r + 0.07239744 * g + 0.91051993 * b,
	];
}

export function linearRGB(L, C, h, p3) {
	const angle = (h * Math.PI) / 180;
	const rgb = fromLab(L, C * Math.cos(angle), C * Math.sin(angle));
	return p3 ? toP3(rgb) : rgb;
}

// Keep lightness and hue fixed. Find the largest usable chroma up to the request.
export function fit(L, C, h, p3) {
	const fits = (c) => linearRGB(L, c, h, p3).every((v) => v >= 0 && v <= 1);
	if (fits(C)) return C;
	let lo = 0;
	let hi = C;
	for (let i = 0; i < 24; i++) {
		const mid = (lo + hi) / 2;
		if (fits(mid)) lo = mid;
		else hi = mid;
	}
	return lo;
}

export function luminance([r, g, b], p3 = false) {
	return p3
		? 0.22897456 * r + 0.69173852 * g + 0.07928691 * b
		: 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
