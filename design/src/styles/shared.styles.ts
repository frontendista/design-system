import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

import { easing, fonts, media } from "./site.stylex";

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
	/** A press scales the control down. */
	press: {
		transform: {
			default: null,
			":active": "scale(0.97)",
		},
	},
	/** Animates the hover and press states. */
	transition: {
		transitionDuration: "0.15s",
		transitionProperty: {
			default: "none",
			[media.motion]: "background-color, color, transform",
		},
		transitionTimingFunction: `ease, ease, ${easing.out}`,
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
