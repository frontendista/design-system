import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

import { media } from "$/styles/site.stylex";

export const styles = stylex.create({
	dialog: {
		width: "min(560px, 92vw)",
		marginBlock: "12vh 0",
		marginInline: "auto",
	},
	query: {
		display: "flex",
		alignItems: "center",
		gap: "12px",
		paddingBlock: "12px",
		paddingInline: "20px 14px",
		borderBlockEndWidth: "1px",
		borderBlockEndStyle: "solid",
		borderBlockEndColor: {
			default: colors.divider,
			":focus-within": colors.focusRing,
		},
	},
	input: {
		flex: 1,
		minWidth: 0,
		borderWidth: 0,
		outlineStyle: "none",
		backgroundColor: "transparent",
		color: "inherit",
	},
	results: {
		maxHeight: "52dvh",
		overflow: "auto",
		padding: "8px",
		scrollPadding: "8px",
	},
	result: {
		display: {
			default: "flex",
			"[hidden]": "none",
		},
		alignItems: "center",
		gap: {
			default: "12px",
			[media.tiny]: "7px",
		},
		paddingBlock: {
			default: "12px",
			[media.tiny]: "10px",
		},
		paddingInline: {
			default: "12px",
			[media.tiny]: "6px",
		},
		borderRadius: "6px",
		backgroundColor: {
			default: null,
			":hover": {
				default: null,
				[media.hover]: colors.surfaceHover,
			},
			":focus-visible": colors.surfaceActive,
		},
		color: {
			default: "inherit",
			":hover": {
				default: null,
				[media.hover]: colors.contentPrimary,
			},
		},
		fontSize: {
			default: "15px",
			[media.tiny]: "14px",
		},
	},
	/** The color of a role. */
	swatch: (color: string) => ({
		flex: "none",
		width: "18px",
		height: "18px",
		borderWidth: "1px",
		borderStyle: "solid",
		borderColor: colors.divider,
		borderRadius: "5px",
		backgroundColor: color,
	}),
	category: {
		marginInlineStart: "auto",
		color: colors.contentSecondary,
	},
	empty: {
		padding: "12px",
		fontSize: "15px",
	},
});
