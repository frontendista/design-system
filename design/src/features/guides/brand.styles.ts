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
		containerType: "inline-size",
	},
	full: { gridColumn: "1 / -1" },
	preview: {
		display: "flex",
		alignItems: "center",
		height: "180px",
		position: "relative",
		"::after": {
			content: '""',
			position: "absolute",
			insetInlineStart: "50%",
			width: "1px",
			height: "64%",
			backgroundColor: colors.divider,
		},
	},
	logoPair: {
		"@container (max-width: 520px)": {
			flexDirection: "column",
			height: "216px",
			"::after": {
				insetInlineStart: "10%",
				insetBlockStart: "50%",
				height: "1px",
				width: "80%",
			},
		},
	},
	sample: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		width: "100%",
		height: "100%",
		minWidth: 0,
		minHeight: 0,
		gap: "clamp(8px, 4cqi, 20px)",
	},
	logo: { width: "min(80%, 440px)" },
	// Reserve at least one sun diameter on both sides of the tile.
	tile: { maxWidth: "75%" },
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
