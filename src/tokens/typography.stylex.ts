import * as stylex from "@stylexjs/stylex";

export const fonts = stylex.defineConsts({
	sans: '"IBM Plex Sans", "Helvetica Neue", Arial, sans-serif',
	mono: '"IBM Plex Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace',
});

// Express the reference sizes in rem and keep the line height proportional.
const role = (size: number, line: number, weight: number, tracking: string) => ({
	fontFamily: fonts.sans,
	fontSize: `${size / 16}rem`,
	lineHeight: line / size,
	fontWeight: weight,
	letterSpacing: tracking,
});

export const typography = stylex.create({
	display: role(48, 56, 600, "-0.02em"),
	title: role(36, 44, 600, "-0.015em"),
	section: role(24, 32, 600, "normal"),
	heading: role(20, 28, 600, "normal"),
	lead: role(18, 28, 400, "normal"),
	body: role(16, 24, 400, "normal"),
	label: role(14, 20, 500, "normal"),
	caption: role(14, 20, 400, "normal"),
	code: {
		...role(14, 20, 400, "normal"),
		fontFamily: fonts.mono,
	},
});
