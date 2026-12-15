import { spacing } from "@frontendista/design-system/spacing.stylex";
import { fonts } from "@frontendista/design-system/typography.stylex";
import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";
import { media } from "$/styles/site.stylex";

export const font = stylex.create({
	grid: {
		display: "grid",
		gridTemplateColumns: {
			default: "repeat(2, minmax(0, 1fr))",
			[media.cards]: "1fr",
		},
		gap: spacing.s16,
	},
	card: {
		containerType: "inline-size",
		padding: "clamp(18px, 2.2vw, 30px)",
	},
	specimen: {
		fontSize: "clamp(30px, 15cqi, 56px)",
		lineHeight: 1.4,
		marginBlock: spacing.s16,
		fontWeight: 400,
	},
	sans: { fontFamily: fonts.sans },
	condensed: { fontVariationSettings: '"wdth" 85' },
	serif: { fontFamily: '"IBM Plex Serif", serif' },
	heading: {
		marginBlockStart: spacing.s40,
		marginBlockEnd: spacing.s8,
	},
	detail: {
		color: colors.contentSecondary,
		fontSize: "15px",
		lineHeight: 1.6,
	},
	list: {
		containerType: "inline-size",
		marginBlockStart: spacing.s20,
	},
	item: {
		borderBlockStartWidth: "1px",
		borderBlockStartStyle: "solid",
		borderBlockStartColor: colors.divider,
	},
	summary: {
		paddingBlock: spacing.s16,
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
