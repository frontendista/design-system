import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

import { easing, media } from "$/styles/site.stylex";

export const styles = stylex.create({
	tiles: {
		display: "grid",
		gridTemplateColumns: {
			default: "repeat(2, minmax(0, 1fr))",
			[media.cards]: "1fr",
		},
		gap: {
			default: "22px",
			[media.medium]: "16px",
		},
	},
	tile: {
		overflow: "hidden",
		borderWidth: "1px",
		borderStyle: "solid",
		borderColor: {
			default: colors.divider,
			":hover": {
				default: null,
				[media.hover]: colors.border,
			},
		},
		borderRadius: "14px",
		backgroundColor: colors.surface,
		transitionDuration: "0.2s",
		transitionProperty: {
			default: "none",
			[media.motion]: "border-color",
		},
		transitionTimingFunction: "ease",
	},
	caption: {
		paddingBlock: {
			default: "21px 23px",
			[media.medium]: "17px 19px",
		},
		paddingInline: {
			default: "24px",
			[media.medium]: "18px",
		},
		borderBlockStartWidth: "1px",
		borderBlockStartStyle: "solid",
		borderBlockStartColor: colors.divider,
	},
	title: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		fontSize: "21px",
		fontWeight: 600,
		letterSpacing: "-0.034em",
		lineHeight: 1.3,
	},
	/** The arrow moves when the pointer is on the tile. */
	arrow: {
		color: {
			default: colors.contentSecondary,
			[stylex.when.ancestor(":hover")]: {
				default: null,
				[media.hover]: colors.contentPrimary,
			},
		},
		transform: {
			default: null,
			[stylex.when.ancestor(":hover")]: {
				default: null,
				[media.hover]: "translateX(3px)",
			},
		},
		transitionDuration: "0.2s",
		transitionProperty: {
			default: "none",
			[media.motion]: "transform, color",
		},
		transitionTimingFunction: `${easing.out}, ease`,
	},
	text: {
		marginBlockStart: "6px",
		color: colors.contentSecondary,
		fontSize: {
			default: "15px",
			[media.medium]: "14px",
		},
		letterSpacing: "-0.012em",
		lineHeight: 1.5,
	},
});
