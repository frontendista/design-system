import { spacing } from "@frontendista/design-system/spacing.stylex";
import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

export const styles = stylex.create({
	grid: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 328px), 1fr))",
		gap: spacing.s16,
	},
	asset: {
		display: "flex",
		flexDirection: "column",
		minWidth: 0,
	},
	full: { gridColumn: "1 / -1" },
	preview: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		height: "180px",
		gap: spacing.s20,
	},
	logo: { width: "min(76%, 440px)" },
	caption: {
		display: "flex",
		flexDirection: "column",
		flexGrow: 1,
		borderBlockStartStyle: "solid",
		borderBlockStartWidth: "1px",
		borderBlockStartColor: colors.divider,
		padding: spacing.s20,
		gap: spacing.s4,
	},
	links: {
		display: "flex",
		flexWrap: "wrap",
		columnGap: spacing.s20,
		marginBlockStart: "auto",
		paddingBlockStart: spacing.s8,
	},
	download: {
		display: "inline-flex",
		alignItems: "center",
		gap: spacing.s4,
		color: colors.accentContent,
		textUnderlineOffset: "3px",
		minHeight: "32px",
	},
});
