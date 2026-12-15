import { spacing } from "@frontendista/design-system/spacing.stylex";
import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

const compact = "@container (max-width: 40rem)";

const narrow = "@container (max-width: 16rem)";

export const styles = stylex.create({
	scale: { containerType: "inline-size" },
	row: {
		display: "grid",
		gridTemplateColumns: {
			default: "9rem 10rem 1fr",
			[compact]: "1fr auto",
			[narrow]: "1fr",
		},
		alignItems: "center",
		columnGap: spacing.s16,
		rowGap: spacing.s4,
		paddingBlock: spacing.s12,
		borderBlockStartWidth: "1px",
		borderBlockStartStyle: "solid",
		borderBlockStartColor: colors.divider,
		overflowWrap: "anywhere",
	},
	size: {
		color: colors.contentSecondary,
		fontVariantNumeric: "tabular-nums",
	},
	use: {
		gridColumn: {
			default: "auto",
			[compact]: "1 / -1",
		},
		display: "grid",
		gridTemplateColumns: {
			default: "4rem 1fr",
			[narrow]: "1fr",
		},
		alignItems: "center",
		columnGap: spacing.s16,
		rowGap: spacing.s8,
		marginBlockStart: {
			default: 0,
			[compact]: spacing.s8,
		},
	},
	bar: (width: string) => ({
		width,
		height: spacing.s12,
		backgroundColor: colors.accent,
	}),
	note: {
		marginBlockStart: spacing.s16,
		color: colors.contentSecondary,
	},
	heading: {
		marginBlockStart: spacing.s48,
		marginBlockEnd: spacing.s8,
	},
	projects: {
		display: "grid",
		gap: spacing.s16,
		padding: spacing.s16,
		marginBlockStart: spacing.s16,
		backgroundColor: colors.surface,
		overflowWrap: "anywhere",
	},
	project: {
		display: "grid",
		gap: spacing.s4,
	},
	detail: { color: colors.contentSecondary },
});
