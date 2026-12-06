import * as stylex from "@stylexjs/stylex";

/**
 * The media queries of the site. With overlapping width queries, the last
 * query in a style object wins (`enableMediaQueryOrder` of StyleX).
 */
export const media = stylex.defineConsts({
	/** A mouse or a trackpad. A touch screen keeps the hover state after a tap. */
	hover: "@media (hover: hover) and (pointer: fine)",
	motion: "@media (prefers-reduced-motion: no-preference)",
	reducedMotion: "@media (prefers-reduced-motion: reduce)",
	forcedColors: "@media (forced-colors: active)",
	/** A narrower sidebar. */
	medium: "@media (max-width: 1100px)",
	/** No sidebar: the menu button opens the navigation. */
	narrow: "@media (max-width: 800px)",
	/** One card per row. */
	cards: "@media (max-width: 670px)",
	small: "@media (max-width: 380px)",
	tiny: "@media (max-width: 360px)",
});

export const fonts = stylex.defineConsts({
	sans: '"Inter", "Helvetica Neue", Arial, sans-serif',
	mono: '"SFMono-Regular", Consolas, "Liberation Mono", monospace',
});

export const easing = stylex.defineConsts({
	/** A fast start and a soft stop, for small changes of the interface. */
	out: "cubic-bezier(0.23, 1, 0.32, 1)",
});

/** The sizes of the page frame. They change with the width of the viewport. */
export const frame = stylex.defineVars({
	/** The height of the header. */
	top: {
		default: "68px",
		"@media (max-width: 800px)": "60px",
	},
	/** The width of the sidebar. */
	rail: {
		default: "249px",
		"@media (max-width: 1100px)": "215px",
	},
	/** The space between the viewport edge and the content of the header. */
	edge: {
		default: "clamp(24px, 3.2vw, 56px)",
		"@media (min-width: 801px) and (max-width: 1100px)": "27px",
		"@media (max-width: 800px)": "20px",
	},
});

/**
 * The root element (`<html>`). Use it with `stylex.when.ancestor` to style an
 * element for the theme in `data-theme`.
 */
export const root = stylex.defineMarker();
