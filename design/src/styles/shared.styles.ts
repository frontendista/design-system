import { fonts } from "@frontendista/design-system/typography.stylex";
import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

import { root } from "./site.stylex";

// Use the saved site theme even when it differs from the browser preference.
export const theme = stylex.create({
	dark: {
		display: {
			default: "block",
			[stylex.when.ancestor('[data-theme="light"]', root)]: "none",
		},
	},
	light: {
		display: {
			default: "none",
			[stylex.when.ancestor('[data-theme="light"]', root)]: "block",
		},
	},
});
export const focus = stylex.create({
	/** The keyboard focus outline of interactive elements. */
	ring: {
		outlineColor: colors.focusRing,
		outlineOffset: "3px",
		outlineStyle: {
			default: null,
			":focus-visible": "solid",
		},
		outlineWidth: "2px",
	},
	/** For an element at the edge of a clipped container. */
	inset: {
		outlineOffset: "-2px",
	},
});

export const control = stylex.create({
	/** Removes the browser styles of a button. */
	reset: {
		padding: 0,
		borderStyle: "none",
		backgroundColor: "transparent",
		color: "inherit",
		cursor: "pointer",
	},
	/** A link without the text styles of a link. */
	plainLink: {
		color: "inherit",
		textDecoration: "none",
	},
});

export const text = stylex.create({
	mono: {
		fontFamily: fonts.mono,
	},
	/** Hidden on the screen. Screen readers read it. */
	visuallyHidden: {
		position: "absolute",
		width: "1px",
		height: "1px",
		overflow: "hidden",
		clipPath: "inset(50%)",
		whiteSpace: "nowrap",
	},
});

export const dialog = stylex.create({
	base: {
		padding: 0,
		borderWidth: "1px",
		borderStyle: "solid",
		borderColor: colors.divider,
		borderRadius: "14px",
		backgroundColor: colors.surface,
		color: colors.contentPrimary,
		// TODO(design): DESIGN.md has no role for a backdrop. This keeps the mix of
		// the earlier stylesheet until it defines one.
		"::backdrop": {
			backgroundColor: `color-mix(in srgb, ${colors.primary} 68%, transparent)`,
		},
	},
});

/**
 * The default marker of `stylex.when.ancestor`. Put it on the element that the
 * condition checks. `.astro` files cannot call `stylex.defaultMarker()`: StyleX
 * does not compile them.
 */
export const marker = stylex.defaultMarker();
