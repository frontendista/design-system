import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

import { media } from "$/styles/site.stylex";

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
	text: {
		marginBlockStart: "6px",
		color: colors.contentSecondary,
	},
});
