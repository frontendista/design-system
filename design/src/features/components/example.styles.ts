import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

import { easing, media } from "$/styles/site.stylex";

export const styles = stylex.create({
	demo: {
		display: "grid",
		placeItems: "center",
		minHeight: "260px",
		paddingBlock: "24px",
		paddingInline: "16px",
		borderWidth: "1px",
		borderStyle: "solid",
		borderColor: colors.divider,
		borderRadius: "12px",
		backgroundColor: colors.surface,
		backgroundImage: `radial-gradient(${colors.divider} 0.8px, transparent 1px)`,
		backgroundPosition: "center",
		backgroundSize: "16px 16px",
		color: colors.contentPrimary,
		fontSize: "15px",
		fontWeight: 500,
		lineHeight: 1.5,
	},
	guidance: {
		marginBlock: "36px",
	},
	guidanceHeading: {
		marginBlockEnd: "10px",
		fontSize: "22px",
		letterSpacing: "-0.035em",
	},
	guidanceText: {
		maxWidth: "62ch",
		color: colors.contentSecondary,
		lineHeight: 1.65,
	},
	/** Centers the content of a demo element. */
	center: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		gap: "9px",
	},
	row: {
		flexWrap: "wrap",
	},
	/** A demo button. Only the press transition runs. */
	button: {
		transform: {
			default: null,
			":active": "scale(0.97)",
		},
		transitionDuration: "140ms",
		transitionProperty: {
			default: "none",
			[media.motion]: {
				default: "transform",
				":focus-visible": "none",
			},
		},
		transitionTimingFunction: easing.out,
	},
	icon: {
		display: "block",
		flexShrink: 0,
		width: "18px",
		height: "18px",
		fill: "none",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: 1.8,
	},
	avatar: {
		display: "grid",
		placeItems: "center",
		width: "56px",
		height: "56px",
		borderRadius: "50%",
		fontSize: "18px",
		fontWeight: 600,
	},
	badge: {
		gap: "7px",
		paddingBlock: "4px",
		paddingInline: "11px",
		borderRadius: "99px",
		fontSize: "13px",
		"::before": {
			content: '""',
			width: "6px",
			height: "6px",
			borderRadius: "50%",
			backgroundColor: "currentColor",
		},
	},
	accent: {
		backgroundColor: colors.accentSubtle,
		color: colors.accentContent,
	},
	info: {
		backgroundColor: colors.infoSubtle,
		color: colors.infoContent,
	},
	success: {
		backgroundColor: colors.successSubtle,
		color: colors.successContent,
	},
	warning: {
		backgroundColor: colors.warningSubtle,
		color: colors.warningContent,
	},
	danger: {
		backgroundColor: colors.dangerSubtle,
		color: colors.dangerContent,
	},
	bookmark: {
		paddingBlock: "11px",
		paddingInline: "18px",
		borderRadius: "9px",
		backgroundColor: {
			default: colors.accent,
			":hover": {
				default: null,
				[media.hover]: colors.accentHover,
			},
			":active": colors.accentActive,
		},
		color: colors.contentOnFill,
		fontWeight: 600,
	},
	/** The icon is filled while the bookmark is pressed. */
	bookmarkIcon: {
		fill: {
			default: "none",
			[stylex.when.ancestor('[aria-pressed="true"]')]: "currentColor",
		},
	},
	fieldset: {
		margin: 0,
		padding: 0,
		borderStyle: "none",
	},
	legend: {
		marginBlockEnd: "6px",
		padding: 0,
		fontWeight: 600,
	},
	choice: {
		justifyContent: "start",
		gap: "12px",
		minHeight: "36px",
		cursor: "pointer",
	},
	/** A field that the user can change: a box, a text field or a select. */
	control: {
		borderWidth: "1px",
		borderStyle: "solid",
		borderColor: {
			default: colors.border,
			":hover": {
				default: null,
				[media.hover]: colors.borderHover,
			},
			":active": colors.borderActive,
		},
		backgroundColor: colors.surface,
		color: colors.contentPrimary,
	},
	checkbox: {
		appearance: {
			default: "none",
			[media.forcedColors]: "auto",
		},
		display: "grid",
		placeItems: "center",
		width: "19px",
		height: "19px",
		margin: 0,
		borderRadius: "5px",
		cursor: "pointer",
	},
	/**
	 * A checkbox or a switch. StyleX replaces all states of a property, so this
	 * style repeats the unchecked states of `control`.
	 */
	checked: {
		borderColor: {
			default: colors.border,
			":hover": {
				default: null,
				[media.hover]: colors.borderHover,
			},
			":active": colors.borderActive,
			":checked": {
				default: colors.accent,
				":hover": {
					default: null,
					[media.hover]: colors.accentHover,
				},
				":active": colors.accentActive,
			},
		},
		backgroundColor: {
			default: colors.surface,
			":checked": {
				default: colors.accent,
				":hover": {
					default: null,
					[media.hover]: colors.accentHover,
				},
				":active": colors.accentActive,
			},
		},
		color: {
			default: colors.contentPrimary,
			":checked": colors.contentOnFill,
		},
	},
	/** The check mark. */
	checkMark: {
		"::before": {
			content: {
				default: null,
				":checked": '""',
			},
			display: {
				default: null,
				[media.forcedColors]: "none",
			},
			width: "5px",
			height: "10px",
			borderColor: "currentColor",
			borderStyle: "solid",
			borderWidth: "0 2px 2px 0",
			transform: "translateY(-1px) rotate(45deg)",
		},
	},
	switch: {
		justifyItems: "start",
		width: "42px",
		height: "24px",
		padding: "3px",
		borderRadius: "99px",
		"::before": {
			content: '""',
			display: {
				default: null,
				[media.forcedColors]: "none",
			},
			width: "16px",
			height: "16px",
			borderRadius: "50%",
			backgroundColor: "currentColor",
			transform: {
				default: null,
				":checked": "translateX(18px)",
			},
			transitionDuration: "140ms",
			transitionProperty: {
				default: "none",
				[media.motion]: {
					default: "transform",
					":focus-visible": "none",
				},
			},
			transitionTimingFunction: easing.out,
		},
	},
	field: {
		display: "grid",
		gap: "8px",
		width: "min(295px, 100%)",
	},
	hint: {
		color: colors.contentTertiary,
		fontSize: "13px",
		fontWeight: 400,
	},
	textField: {
		width: "100%",
		minWidth: 0,
		paddingBlock: "10px",
		paddingInline: "12px",
		borderRadius: "8px",
		fontSize: "16px",
		"::placeholder": {
			color: colors.contentTertiary,
		},
	},
	select: {
		cursor: "pointer",
	},
	tabs: {
		width: "min(360px, 100%)",
	},
	tabList: {
		display: "flex",
		borderBlockEndWidth: "1px",
		borderBlockEndStyle: "solid",
		borderBlockEndColor: colors.divider,
	},
	tab: {
		flex: 1,
		paddingBlock: "10px",
		borderBlockEndWidth: "2px",
		borderBlockEndStyle: "solid",
		borderBlockEndColor: {
			default: "transparent",
			'[aria-selected="true"]': colors.accent,
		},
		backgroundColor: {
			default: "transparent",
			":hover": {
				default: null,
				[media.hover]: colors.surfaceHover,
			},
			":active": colors.surfaceActive,
		},
		color: {
			default: colors.contentSecondary,
			'[aria-selected="true"]': colors.contentPrimary,
		},
		fontWeight: {
			default: null,
			'[aria-selected="true"]': 600,
		},
	},
	tabPanel: {
		paddingBlock: "20px",
		color: colors.contentSecondary,
		textAlign: "center",
	},
	tooltipAnchor: {
		position: "relative",
	},
	iconButton: {
		width: "44px",
		height: "44px",
		borderRadius: "10px",
		backgroundColor: {
			default: colors.surface,
			":hover": {
				default: null,
				[media.hover]: colors.surfaceHover,
			},
			":active": colors.surfaceActive,
		},
	},
	/** A message above or below the button, centered on it. */
	floating: {
		position: "absolute",
		left: "50%",
		width: "max-content",
		maxWidth: "min(68vw, 275px)",
		fontSize: "13px",
		textAlign: "center",
		transform: "translateX(-50%)",
	},
	result: {
		top: "calc(100% + 10px)",
	},
	/** Visible on hover and on keyboard focus, until the user presses Escape. */
	tooltip: {
		visibility: {
			default: "hidden",
			[stylex.when.ancestor(":focus-within:not([data-dismissed])")]: "visible",
			[stylex.when.ancestor(":hover:not([data-dismissed])")]: {
				default: null,
				[media.hover]: "visible",
			},
		},
		bottom: "calc(100% + 10px)",
		paddingBlock: "6px",
		paddingInline: "10px",
		borderWidth: "1px",
		borderStyle: "solid",
		borderColor: colors.divider,
		borderRadius: "7px",
		backgroundColor: colors.surfaceHover,
		// The pointer can move from the button to the tooltip.
		"::after": {
			content: '""',
			position: "absolute",
			inset: "100% 0 -12px",
		},
	},
});
