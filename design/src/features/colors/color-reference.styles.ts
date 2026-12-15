import { spacing } from "@frontendista/design-system/spacing.stylex";
import { fonts } from "@frontendista/design-system/typography.stylex";
import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

import { media } from "$/styles/site.stylex";

/** The color reference is narrow: a phone, or a tablet with the sidebar. */
const narrow = "@container (max-width: 600px)";
/** Stack each token value below its label and copy action. */
const stackValues = "@media (max-width: 440px)";

export const styles = stylex.create({
	reference: {
		marginBlockStart: spacing.s40,
		containerType: "inline-size",
	},
	heading: {
		color: colors.contentPrimary,
		fontSize: "22px",
		fontWeight: 600,
		letterSpacing: "-0.035em",
		lineHeight: 1.3,
	},
	text: {
		color: colors.contentSecondary,
		fontSize: "14px",
		lineHeight: 1.6,
	},
	code: {
		fontFamily: fonts.mono,
		fontSize: "13px",
		lineHeight: 1.5,
	},
	scaleHeading: {
		display: "flex",
		flexWrap: "wrap",
		alignItems: "baseline",
		justifyContent: "space-between",
		gap: "6px 12px",
	},
	chart: {
		display: "grid",
		gap: {
			default: "clamp(5px, 0.9cqi, 10px)",
			[narrow]: "clamp(2px, 1cqi, 5px)",
		},
		marginBlock: "26px 18px",
	},
	row: {
		display: "grid",
		gridTemplateColumns: {
			default: "80px repeat(11, minmax(0, 1fr))",
			[narrow]: "repeat(11, minmax(0, 1fr))",
		},
		alignItems: "center",
		gap: {
			default: "clamp(5px, 0.9cqi, 10px)",
			[narrow]: "clamp(2px, 1cqi, 5px)",
		},
	},
	legend: {
		color: colors.contentTertiary,
		fontFamily: fonts.mono,
		fontSize: {
			default: "12px",
			[narrow]: "clamp(9px, 3cqi, 12px)",
		},
		lineHeight: 1.5,
		textAlign: "center",
	},
	/** A group of columns: surfaces, borders, fills or content. */
	group: {
		gridColumnEnd: "span 3",
		paddingBlockEnd: "6px",
		borderBlockEndWidth: "1px",
		borderBlockEndStyle: "solid",
		borderBlockEndColor: colors.divider,
		color: colors.contentSecondary,
		fontSize: {
			default: "13px",
			[narrow]: "12px",
		},
	},
	/** The first column of the scales. The scale names are in the first column of a wide chart. */
	firstColumn: {
		gridColumnStart: {
			default: 2,
			[narrow]: 1,
		},
	},
	twoColumns: {
		gridColumnEnd: "span 2",
	},
	scaleName: {
		gridColumn: {
			default: null,
			[narrow]: "1 / -1",
		},
		marginBlockStart: {
			default: null,
			[narrow]: "12px",
		},
		fontSize: {
			default: "14px",
			[narrow]: "13px",
		},
		fontWeight: 500,
	},
	chip: (color: string) => ({
		display: "block",
		height: "clamp(40px, 6cqi, 60px)",
		borderWidth: "1px",
		borderStyle: "solid",
		borderColor: colors.divider,
		borderRadius: "clamp(4px, 0.8cqi, 8px)",
		backgroundColor: color,
	}),
	/** A thin outline on hover. The focus ring replaces it on keyboard focus. */
	chipHover: {
		outlineColor: {
			default: colors.focusRing,
			":hover": {
				default: null,
				[media.hover]: colors.contentPrimary,
			},
		},
		outlineOffset: {
			default: "3px",
			":hover": {
				default: null,
				[media.hover]: "2px",
			},
		},
		outlineStyle: {
			default: null,
			":focus-visible": "solid",
			":hover": {
				default: null,
				[media.hover]: "solid",
			},
		},
		outlineWidth: {
			default: "2px",
			":hover": {
				default: null,
				[media.hover]: "1px",
			},
		},
	},
	hint: {
		marginBlockEnd: "34px",
		paddingBlockEnd: "34px",
		borderBlockEndWidth: "1px",
		borderBlockEndStyle: "solid",
		borderBlockEndColor: colors.divider,
	},
	extras: {
		display: "grid",
		gridTemplateColumns: {
			default: "repeat(3, minmax(0, 1fr))",
			[narrow]: "repeat(2, minmax(0, 1fr))",
		},
		gap: {
			default: "12px 24px",
			[narrow]: "10px",
		},
		marginBlockStart: "22px",
	},
	extra: {
		display: "flex",
		flexDirection: {
			default: null,
			[narrow]: "column",
		},
		alignItems: {
			default: "center",
			[narrow]: "start",
		},
		gap: {
			default: "14px",
			[narrow]: "5px",
		},
		minHeight: "44px",
		borderRadius: "6px",
	},
	extraChip: {
		width: {
			default: "36px",
			[narrow]: "100%",
		},
		height: "36px",
		outlineColor: colors.contentPrimary,
		outlineOffset: "2px",
		outlineStyle: {
			default: null,
			[stylex.when.ancestor(":hover")]: {
				default: null,
				[media.hover]: "solid",
			},
		},
		outlineWidth: "1px",
	},
	extraName: {
		color: colors.contentPrimary,
		fontSize: {
			default: "13px",
			[narrow]: "12px",
		},
	},
	dialog: {
		width: "min(460px, 100% - 32px)",
		maxHeight: "90dvh",
		overscrollBehavior: "contain",
		"::backdrop": {
			backdropFilter: "blur(6px)",
		},
	},
	sample: {
		display: "flex",
		justifyContent: "end",
		height: "clamp(84px, 16dvh, 156px)",
		padding: "14px",
		borderBlockEndWidth: "1px",
		borderBlockEndStyle: "solid",
		borderBlockEndColor: colors.divider,
	},
	close: {
		paddingInline: spacing.s12,
		height: "36px",
		fontSize: "14px",
		borderWidth: "1px",
		borderStyle: "solid",
		borderColor: colors.divider,
		borderRadius: "8px",
		backgroundColor: {
			default: colors.surface,
			":hover": {
				default: null,
				[media.hover]: colors.surfaceHover,
			},
		},
		outlineOffset: "-5px",
	},
	info: {
		padding: "clamp(16px, 5vw, 24px)",
	},
	purpose: {
		marginBlock: "6px 16px",
	},
	/** A value with a copy button. The button covers the whole row. */
	copy: {
		position: "relative",
		display: {
			default: "grid",
			"[hidden]": "none",
		},
		gridTemplateColumns: {
			default: "66px minmax(0, 1fr)",
			[stackValues]: "minmax(0, 1fr)",
		},
		alignItems: "center",
		gap: spacing.s8,
		width: "100%",
		paddingBlock: spacing.s12,
		paddingInlineEnd: {
			default: "48px",
			[stackValues]: 0,
		},
		borderBlockStartWidth: "1px",
		borderBlockStartStyle: "solid",
		borderBlockStartColor: colors.divider,
		color: colors.contentSecondary,
		fontSize: "13px",
	},
	copyValue: {
		color: colors.contentPrimary,
		overflowWrap: "anywhere",
	},
	copyButton: {
		position: "absolute",
		inset: 0,
		display: "grid",
		placeItems: {
			default: "center end",
			[stackValues]: "start end",
		},
		paddingBlockStart: {
			default: 0,
			[stackValues]: "12px",
		},
		color: {
			default: colors.contentSecondary,
			":hover": {
				default: null,
				[media.hover]: colors.accentContent,
			},
		},
	},
	feedback: {
		marginBlockStart: {
			default: "5px",
			":empty": 0,
		},
	},
	pairs: {
		marginBlockStart: spacing.s12,
		borderBlockStartWidth: "1px",
		borderBlockStartStyle: "solid",
		borderBlockStartColor: colors.divider,
		fontSize: "14px",
	},
	pairsSummary: {
		paddingBlockStart: spacing.s16,
		color: {
			default: null,
			":hover": {
				default: null,
				[media.hover]: colors.accentContent,
			},
		},
		cursor: "pointer",
	},
	pairList: {
		display: "grid",
		gap: spacing.s8,
		marginBlock: "14px 0",
		padding: 0,
		listStyle: "none",
	},
	pair: {
		display: "flex",
		flexWrap: "wrap",
		justifyContent: "space-between",
		gap: spacing.s8,
		color: colors.contentSecondary,
		fontFamily: fonts.mono,
		fontSize: "12px",
		lineHeight: 1.6,
	},
});
