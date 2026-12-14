import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";
import { fonts, media } from "$/styles/site.stylex";

export const font = stylex.create({
	grid: {
		display: "grid",
		gridTemplateColumns: {
			default: "repeat(2, minmax(0, 1fr))",
			[media.cards]: "1fr",
		},
		gap: "14px",
	},
	card: {
		containerType: "inline-size",
		padding: "clamp(18px, 2.2vw, 30px)",
	},
	label: {
		fontSize: "16px",
		fontWeight: 600,
	},
	specimen: {
		fontSize: "clamp(30px, 15cqi, 56px)",
		lineHeight: 1.4,
		marginBlock: "18px",
		fontWeight: 400,
	},
	sans: { fontFamily: fonts.sans },
	condensed: { fontVariationSettings: '"wdth" 85' },
	serif: { fontFamily: '"IBM Plex Serif", serif' },
	heading: {
		marginBlockStart: "42px",
		marginBlockEnd: "10px",
		fontSize: "24px",
		letterSpacing: "-0.025em",
	},
	detail: {
		color: colors.contentSecondary,
		fontSize: "15px",
		lineHeight: 1.6,
	},
	list: {
		containerType: "inline-size",
		marginBlockStart: "20px",
	},
	item: {
		borderBlockStartWidth: "1px",
		borderBlockStartStyle: "solid",
		borderBlockStartColor: colors.divider,
	},
	summary: {
		paddingBlock: "16px",
		cursor: "pointer",
	},
	family: {
		float: "right",
		"@media (max-width: 460px)": {
			float: "none",
			display: "block",
		},
	},
	sample: (family: string) => ({
		display: {
			default: "none",
			[stylex.when.ancestor("[open]")]: "block",
		},
		fontFamily: '"IBM Plex ' + family + '", sans-serif',
	}),
	path: { overflowWrap: "anywhere" },
	link: {
		color: colors.accentContent,
		textUnderlineOffset: "3px",
	},
});
