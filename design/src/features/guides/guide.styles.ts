import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

import { easing, fonts, media } from "$/styles/site.stylex";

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
	/** A row of the type, spacing or motion samples. */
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
	motionRow: {
		display: "grid",
		gridTemplateColumns: "52px 1fr 54px",
	},
	track: {
		borderRadius: "5px",
		backgroundColor: colors.surfaceActive,
	},
	/** The sample moves to the end of the track when the button is pressed. */
	knob: (duration: string) => ({
		position: "relative",
		left: {
			default: 0,
			[stylex.when.ancestor(':has([aria-pressed="true"])')]: "calc(100% - 34px)",
		},
		display: "block",
		width: "34px",
		height: "34px",
		borderRadius: "6px",
		backgroundColor: colors.accent,
		transitionDuration: duration,
		transitionProperty: {
			default: "left",
			[media.reducedMotion]: "none",
		},
		transitionTimingFunction: easing.out,
	}),
	action: {
		display: "inline-flex",
		alignItems: "center",
		gap: "10px",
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
	gallery: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fill, minmax(106px, 1fr))",
		gap: "10px",
	},
	galleryItem: {
		display: "grid",
		placeContent: "center",
		justifyItems: "center",
		gap: "12px",
		minHeight: "98px",
		fontSize: "14px",
	},
	/** The result of a copy. It floats at the bottom of the viewport. */
	status: {
		position: {
			default: null,
			":not(:empty)": "sticky",
		},
		insetBlockEnd: {
			default: null,
			":not(:empty)": "18px",
		},
		display: {
			default: null,
			":not(:empty)": "block",
		},
		width: {
			default: null,
			":not(:empty)": "fit-content",
		},
		marginBlock: {
			default: null,
			":not(:empty)": "18px",
		},
		marginInline: {
			default: null,
			":not(:empty)": "auto",
		},
		paddingBlock: {
			default: null,
			":not(:empty)": "10px",
		},
		paddingInline: {
			default: null,
			":not(:empty)": "16px",
		},
		borderWidth: {
			default: null,
			":not(:empty)": "1px",
		},
		borderStyle: {
			default: null,
			":not(:empty)": "solid",
		},
		borderColor: colors.divider,
		borderRadius: "9px",
		backgroundColor: {
			default: null,
			":not(:empty)": colors.surfaceHover,
		},
	},
	catalog: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
		gap: "14px",
	},
	catalogItem: {
		padding: "22px",
	},
	catalogTitle: {
		display: "flex",
		alignItems: "center",
		gap: "12px",
	},
	catalogName: {
		flex: 1,
		fontSize: "19px",
		letterSpacing: "-0.025em",
	},
	catalogText: {
		marginBlockStart: "14px",
		color: colors.contentSecondary,
		fontSize: "15px",
	},
});
