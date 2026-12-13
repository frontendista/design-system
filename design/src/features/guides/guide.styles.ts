import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

import { fonts, media } from "$/styles/site.stylex";

/** Type rows stack the label above the sample. */
const stacked = "@media (max-width: 680px)";

export const styles = stylex.create({
	code: {
		color: colors.contentSecondary,
		fontFamily: fonts.mono,
		fontSize: "13px",
	},
	note: {
		maxWidth: "62ch",
		marginBlockStart: "24px",
		color: colors.contentSecondary,
		lineHeight: 1.6,
	},
	/** A row of the type or spacing samples. */
	row: {
		display: "flex",
		alignItems: "center",
		gap: "16px",
		paddingBlock: "21px",
		borderBlockStartWidth: "1px",
		borderBlockStartStyle: "solid",
		borderBlockStartColor: colors.divider,
		fontSize: "15px",
	},
	typeRow: {
		display: {
			default: "flex",
			[stacked]: "block",
		},
	},
	typeLabel: {
		display: {
			default: null,
			[stacked]: "flex",
		},
		justifyContent: {
			default: null,
			[stacked]: "space-between",
		},
		minWidth: "145px",
		marginBlockEnd: {
			default: null,
			[stacked]: "12px",
		},
	},
	typeSize: {
		display: "block",
		marginBlockStart: "3px",
	},
	typeSample: (size: string, lineHeight: number) => ({
		fontSize: {
			default: size,
			[stacked]: `min(${size}, 10vw)`,
		},
		lineHeight,
	}),
	typeHeading: {
		fontWeight: 600,
		letterSpacing: "-0.04em",
	},
	typeCode: {
		fontFamily: fonts.mono,
	},
	spaceRow: {
		paddingBlock: "13px",
	},
	spaceBar: (width: string) => ({
		width,
		height: "16px",
		borderRadius: "3px",
		backgroundColor: colors.accent,
	}),
	label: {
		minWidth: "52px",
	},
	end: {
		marginInlineStart: "auto",
	},
	action: {
		display: "inline-block",
		marginBlockStart: "20px",
		paddingBlock: "10px",
		paddingInline: "16px",
		borderRadius: "8px",
		backgroundColor: {
			default: colors.accent,
			":hover": {
				default: null,
				[media.hover]: colors.accentHover,
			},
		},
		color: colors.contentOnFill,
		fontSize: "15px",
		fontWeight: 600,
	},
	/** A card on the neutral surface. */
	card: {
		borderWidth: "1px",
		borderStyle: "solid",
		borderColor: colors.divider,
		borderRadius: "12px",
		backgroundColor: colors.surface,
	},
	cardHover: {
		borderColor: {
			default: colors.divider,
			":hover": {
				default: null,
				[media.hover]: colors.border,
			},
		},
		backgroundColor: {
			default: colors.surface,
			":hover": {
				default: null,
				[media.hover]: colors.surfaceHover,
			},
		},
	},
	lockup: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		gap: "0.32em",
		height: "clamp(200px, 24vw, 320px)",
		fontSize: "clamp(30px, 5vw, 70px)",
		fontWeight: 700,
		letterSpacing: "-0.06em",
	},
	lockupSymbol: {
		width: "1.25em",
		height: "1.25em",
	},
	catalog: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
		gap: "14px",
	},
	catalogItem: {
		padding: "22px",
	},
	catalogName: {
		fontSize: "19px",
		letterSpacing: "-0.025em",
	},
	catalogText: {
		marginBlockStart: "14px",
		color: colors.contentSecondary,
		fontSize: "15px",
	},
});
