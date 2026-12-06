import { colors } from "@frontendista/design-system/tokens.stylex";
import * as stylex from "@stylexjs/stylex";

import { fonts, frame, media, root } from "$/styles/site.stylex";

export const styles = stylex.create({
	/** The theme comes from `data-theme` (`@frontendista/design-system/theme.css`). */
	page: {
		backgroundColor: colors.background,
		color: colors.contentPrimary,
		fontFamily: fonts.sans,
		WebkitFontSmoothing: "antialiased",
		scrollPaddingTop: frame.top,
		// An open dialog or the open navigation stops the page scroll.
		overflow: {
			default: null,
			":has(dialog[open])": "hidden",
			"[data-nav-open]": "hidden",
		},
		"::selection": {
			backgroundColor: colors.accent,
			color: colors.contentOnFill,
		},
	},
	/** Visible only when it has the keyboard focus. */
	skipLink: {
		position: {
			default: "absolute",
			":focus": "fixed",
		},
		insetBlockStart: {
			default: null,
			":focus": "1rem",
		},
		insetInlineStart: {
			default: null,
			":focus": "1rem",
		},
		zIndex: {
			default: null,
			":focus": 50,
		},
		width: {
			default: "1px",
			":focus": "auto",
		},
		height: {
			default: "1px",
			":focus": "auto",
		},
		margin: {
			default: "-1px",
			":focus": 0,
		},
		paddingBlock: {
			default: 0,
			":focus": "0.5rem",
		},
		paddingInline: {
			default: 0,
			":focus": "1rem",
		},
		overflow: {
			default: "hidden",
			":focus": "visible",
		},
		clipPath: {
			default: "inset(50%)",
			":focus": "none",
		},
		whiteSpace: {
			default: "nowrap",
			":focus": "normal",
		},
		borderWidth: 0,
		backgroundColor: {
			default: null,
			":focus": colors.surface,
		},
	},
	header: {
		position: "sticky",
		insetBlockStart: 0,
		zIndex: 4,
		borderBlockEndWidth: "1px",
		borderBlockEndStyle: "solid",
		borderBlockEndColor: colors.divider,
		backgroundColor: colors.background,
	},
	bar: {
		display: "flex",
		alignItems: "center",
		maxWidth: "1536px",
		height: `calc(${frame.top} - 1px)`,
		marginInline: "auto",
		paddingInline: frame.edge,
	},
	/** An icon button in the header or the search dialog. */
	tool: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		flexShrink: 0,
		width: "36px",
		height: "36px",
		borderRadius: "8px",
		backgroundColor: {
			default: "transparent",
			":hover": {
				default: null,
				[media.hover]: colors.surfaceHover,
			},
		},
		color: {
			default: "inherit",
			":hover": {
				default: null,
				[media.hover]: colors.contentPrimary,
			},
		},
	},
	menuButton: {
		display: {
			default: "none",
			[media.narrow]: "flex",
		},
		marginInlineStart: "-9px",
		marginInlineEnd: "8px",
	},
	/** The menu icon. The close icon replaces it when the navigation is open. */
	menuIcon: {
		display: {
			default: "block",
			[stylex.when.ancestor('[aria-expanded="true"]')]: "none",
		},
	},
	closeIcon: {
		display: {
			default: "none",
			[stylex.when.ancestor('[aria-expanded="true"]')]: "block",
		},
	},
	brand: {
		display: "flex",
		alignItems: "center",
		gap: {
			default: "9px",
			[media.narrow]: "7px",
		},
		fontSize: {
			default: "23px",
			[media.narrow]: "21px",
			[media.small]: "18px",
		},
		fontWeight: 700,
		letterSpacing: "-0.06em",
		lineHeight: 1,
	},
	brandImage: {
		width: {
			default: "28px",
			[media.narrow]: "24px",
		},
		height: {
			default: "28px",
			[media.narrow]: "24px",
		},
	},
	slash: {
		display: {
			default: null,
			[media.narrow]: "none",
		},
		width: "1px",
		height: "23px",
		marginBlock: 0,
		marginInline: "21px 18px",
		backgroundColor: colors.border,
		transform: "skewX(-19deg)",
	},
	product: {
		display: {
			default: null,
			[media.narrow]: "none",
		},
		fontSize: "17px",
		fontWeight: 500,
		letterSpacing: "-0.025em",
	},
	search: {
		display: "flex",
		alignItems: "center",
		justifyContent: {
			default: null,
			[media.narrow]: "center",
		},
		gap: "9px",
		width: {
			default: "clamp(210px, 19vw, 288px)",
			[media.narrow]: "36px",
		},
		height: "36px",
		marginInlineStart: "auto",
		paddingBlock: 0,
		paddingInline: {
			default: "11px 7px",
			[media.narrow]: 0,
		},
		borderWidth: "1px",
		borderStyle: {
			default: "solid",
			[media.narrow]: "none",
		},
		borderColor: colors.divider,
		borderRadius: "8px",
		backgroundColor: {
			default: colors.surface,
			":hover": {
				default: null,
				[media.hover]: colors.surfaceHover,
			},
			[media.narrow]: "transparent",
		},
		color: {
			default: colors.contentSecondary,
			":hover": {
				default: null,
				[media.hover]: colors.contentPrimary,
			},
			[media.narrow]: "inherit",
		},
		fontSize: "14px",
	},
	searchIcon: {
		width: {
			default: null,
			[media.narrow]: "20px",
		},
		height: {
			default: null,
			[media.narrow]: "20px",
		},
	},
	/** Only screen readers read the label on a narrow screen. */
	searchLabel: {
		position: {
			default: null,
			[media.narrow]: "absolute",
		},
		width: {
			default: null,
			[media.narrow]: "1px",
		},
		height: {
			default: null,
			[media.narrow]: "1px",
		},
		overflow: {
			default: null,
			[media.narrow]: "hidden",
		},
		clipPath: {
			default: null,
			[media.narrow]: "inset(50%)",
		},
	},
	shortcut: {
		display: {
			default: "flex",
			[media.narrow]: "none",
		},
		alignItems: "center",
		height: "21px",
		marginInlineStart: "auto",
		paddingBlock: 0,
		paddingInline: "5px",
		borderWidth: "1px",
		borderStyle: "solid",
		borderColor: colors.divider,
		borderRadius: "4px",
		fontSize: "11px",
	},
	github: {
		display: {
			default: "flex",
			[media.small]: "none",
		},
		marginInline: {
			default: "17px 0",
			[media.narrow]: "4px",
		},
	},
	githubIcon: {
		display: "block",
		flexShrink: 0,
	},
	split: {
		display: {
			default: null,
			[media.narrow]: "none",
		},
		width: "1px",
		height: "20px",
		marginBlock: 0,
		marginInline: "12px",
		backgroundColor: colors.divider,
	},
	themeButton: {
		marginInlineEnd: "-7px",
	},
	/** The sun icon: "switch to light". It is visible in the dark theme. */
	sunIcon: {
		display: {
			default: "block",
			[stylex.when.ancestor('[data-theme="light"]', root)]: "none",
		},
	},
	moonIcon: {
		display: {
			default: "none",
			[stylex.when.ancestor('[data-theme="light"]', root)]: "block",
		},
	},
	shell: {
		display: {
			default: "grid",
			[media.narrow]: "block",
		},
		gridTemplateColumns: `${frame.rail} minmax(0, 1fr)`,
		maxWidth: "1536px",
		marginInline: "auto",
	},
	/** A column on a wide screen. A panel that the menu button opens on a narrow screen. */
	sidebar: {
		display: {
			default: null,
			[media.narrow]: "none",
			"[data-open]": {
				default: null,
				[media.narrow]: "block",
			},
		},
		position: {
			default: "sticky",
			[media.narrow]: "fixed",
		},
		insetBlockStart: frame.top,
		insetInline: {
			default: null,
			[media.narrow]: 0,
		},
		zIndex: {
			default: null,
			[media.narrow]: 3,
		},
		height: `calc(100dvh - ${frame.top})`,
		overflow: "auto",
		paddingBlock: {
			default: "36px 50px",
			[media.narrow]: "20px 60px",
		},
		paddingInline: {
			default: `calc(${frame.edge} - 12px) 22px`,
			[media.narrow]: frame.edge,
		},
		borderInlineEndWidth: {
			default: "1px",
			[media.narrow]: 0,
		},
		borderInlineEndStyle: "solid",
		borderInlineEndColor: colors.divider,
		backgroundColor: colors.background,
		scrollbarColor: `${colors.divider} transparent`,
		scrollbarWidth: "thin",
	},
	sidebarSection: {
		marginBlockStart: "27px",
	},
	sidebarHeading: {
		marginBlock: "0 10px",
		marginInline: "12px 0",
		fontSize: "14px",
		fontWeight: 600,
		letterSpacing: "-0.015em",
	},
	sidebarLink: {
		display: "flex",
		alignItems: "center",
		gap: "12px",
		height: {
			default: "36px",
			[media.narrow]: "44px",
		},
		marginBlock: "1px",
		paddingBlock: 0,
		paddingInline: "12px",
		borderRadius: "7px",
		backgroundColor: {
			default: null,
			":hover": {
				default: null,
				[media.hover]: colors.surfaceHover,
			},
		},
		color: {
			default: colors.contentSecondary,
			":hover": {
				default: null,
				[media.hover]: colors.contentPrimary,
			},
		},
		fontSize: {
			default: "14px",
			[media.narrow]: "16px",
		},
		letterSpacing: "-0.01em",
	},
	/** The link of the current page, with a bar at the start. */
	sidebarLinkCurrent: {
		position: "relative",
		backgroundColor: colors.accentSubtle,
		color: colors.accentContent,
		fontWeight: 500,
		"::before": {
			content: '""',
			position: "absolute",
			insetInlineStart: 0,
			width: "3px",
			height: "16px",
			borderRadius: "4px",
			backgroundColor: "currentColor",
		},
	},
	sidebarIconCurrent: {
		strokeWidth: 2,
	},
	main: {
		minWidth: 0,
		paddingBlock: {
			default: "clamp(42px, 4vw, 70px) 48px",
			[media.narrow]: "36px",
		},
		paddingInline: {
			default: "clamp(36px, 6.1vw, 98px)",
			[media.medium]: "4vw",
			[media.narrow]: frame.edge,
		},
	},
	article: {
		maxWidth: "1000px",
		marginInline: "auto",
	},
	intro: {
		marginBlockEnd: {
			default: "36px",
			[media.narrow]: "28px",
		},
	},
	breadcrumb: {
		display: "flex",
		alignItems: "center",
		gap: "10px",
		marginBlockEnd: "20px",
		color: colors.contentSecondary,
		fontSize: "14px",
	},
	breadcrumbSeparator: {
		color: colors.border,
	},
	heading: {
		display: "flex",
		flexWrap: "wrap",
		alignItems: "center",
		fontSize: {
			default: "clamp(44px, 4.35vw, 68px)",
			[media.tiny]: "11.5vw",
		},
		fontWeight: 600,
		letterSpacing: "-0.052em",
		lineHeight: 1.08,
	},
	/** The heading of a page below the home page. */
	pageHeading: {
		fontSize: {
			default: "clamp(38px, 3.8vw, 56px)",
			[media.tiny]: "10vw",
		},
	},
	dot: {
		color: colors.accent,
	},
	previewBadge: {
		marginInlineStart: {
			default: "16px",
			[media.tiny]: "8px",
		},
		paddingBlock: "5px",
		paddingInline: "8px",
		borderRadius: "6px",
		backgroundColor: colors.surfaceHover,
		color: colors.contentSecondary,
		fontFamily: fonts.mono,
		fontSize: {
			default: "12px",
			[media.tiny]: "11px",
		},
		fontWeight: 400,
		letterSpacing: 0,
		lineHeight: "normal",
	},
	description: {
		marginBlockStart: {
			default: "14px",
			[media.narrow]: "12px",
		},
		color: colors.contentSecondary,
		fontSize: "clamp(17px, 1.35vw, 21px)",
		letterSpacing: "-0.018em",
		lineHeight: 1.5,
		textWrap: "pretty",
	},
	pagination: {
		display: "flex",
		marginBlockStart: {
			default: "48px",
			[media.narrow]: "32px",
		},
		paddingBlockStart: "24px",
		borderBlockStartWidth: "1px",
		borderBlockStartStyle: "solid",
		borderBlockStartColor: colors.divider,
	},
	paginationLink: {
		display: "flex",
		alignItems: "center",
		gap: "10px",
		paddingBlock: "6px",
		color: {
			default: "inherit",
			":hover": {
				default: null,
				[media.hover]: colors.accentContent,
			},
		},
		fontSize: "15px",
	},
	paginationNext: {
		marginInlineStart: "auto",
	},
});
