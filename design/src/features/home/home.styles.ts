import { spacing } from "@frontendista/design-system/spacing.stylex";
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
			default: spacing.s24,
			[media.medium]: spacing.s16,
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
			default: spacing.s24,
			[media.medium]: spacing.s16,
		},
		paddingInline: {
			default: spacing.s24,
			[media.medium]: spacing.s16,
		},
		borderBlockStartWidth: "1px",
		borderBlockStartStyle: "solid",
		borderBlockStartColor: colors.divider,
	},
	text: {
		marginBlockStart: spacing.s4,
		color: colors.contentSecondary,
	},
});
