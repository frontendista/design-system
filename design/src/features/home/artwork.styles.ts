import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

import { media } from "$/styles/site.stylex";

export const styles = stylex.create({
	art: {
		position: "relative",
		display: "grid",
		placeItems: "center",
		height: {
			default: "clamp(170px, 14vw, 218px)",
			[media.cards]: "clamp(154px, 43vw, 232px)",
		},
		overflow: "hidden",
		containerType: "inline-size",
	},
	surface: {
		backgroundColor: colors.surface,
	},
	glow: {
		backgroundImage: `radial-gradient(ellipse at 42% 72%, ${colors.accentSubtle}, transparent 65%)`,
	},
	dots: {
		backgroundImage: `radial-gradient(${colors.divider} 0.85px, transparent 1px)`,
		backgroundPosition: "center",
		backgroundSize: "15px 15px",
	},
	drawing: {
		position: "absolute",
		display: "block",
		width: "100%",
		maxWidth: "100%",
		height: "100%",
	},
	collage: {
		display: "grid",
		gap: "18px",
		transform: {
			default: "scale(1.05)",
			"@container (max-width: 335px)": "scale(0.88)",
		},
	},
	row: {
		display: "flex",
		alignItems: "center",
		gap: "18px",
	},
	rowOffset: {
		marginInlineStart: "22px",
	},
	item: {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		gap: "8px",
		fontSize: "14px",
		fontWeight: 500,
		letterSpacing: "-0.015em",
	},
	create: {
		height: "38px",
		paddingBlock: 0,
		paddingInline: "13px 16px",
		borderRadius: "8px",
		backgroundColor: colors.contentPrimary,
		color: colors.background,
	},
	toggle: {
		width: "48px",
		height: "26px",
		borderRadius: "35px",
		backgroundColor: colors.accent,
		"::after": {
			content: '""',
			width: "20px",
			height: "20px",
			marginInlineStart: "22px",
			borderRadius: "50%",
			backgroundColor: colors.contentOnFill,
		},
	},
	check: {
		width: "26px",
		height: "26px",
		borderRadius: "7px",
		backgroundColor: colors.accent,
		color: colors.contentOnFill,
	},
	checkIcon: {
		strokeWidth: 2.5,
	},
	keys: {
		gap: 0,
		padding: "3px",
		borderWidth: "1px",
		borderStyle: "solid",
		borderColor: colors.border,
		borderRadius: "9px",
		backgroundColor: colors.surface,
	},
	key: {
		boxSizing: "content-box",
		paddingBlock: "6px",
		paddingInline: "10px",
		color: colors.contentSecondary,
	},
	keySelected: {
		borderRadius: "5px",
		backgroundColor: colors.surfaceActive,
		color: colors.contentPrimary,
	},
	tag: {
		gap: "7px",
		paddingBlock: "4px",
		paddingInline: "11px",
		borderRadius: "32px",
		backgroundColor: colors.successSubtle,
		color: colors.successContent,
		fontSize: "13px",
	},
	tagDot: {
		width: "7px",
		height: "7px",
		borderRadius: "100%",
		backgroundColor: "currentColor",
	},
	initials: {
		width: "34px",
		height: "34px",
		borderRadius: "100%",
		backgroundColor: colors.accentSubtleActive,
		color: colors.accentContentStrong,
		fontSize: "13px",
	},
});
