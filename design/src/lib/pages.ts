export const sections = [
	{
		title: "Foundations",
		items: [
			{
				slug: "",
				name: "Introduction",
				showDescription: true,
				description: "The visual language and building blocks of frontendista.",
			},
			{
				slug: "colors",
				name: "Colors",
				description:
					"Takt uses six color scales. Semantic tokens define the colors of text, surfaces, borders and fills in both themes.",
			},
			{
				slug: "font",
				name: "Font",
				description: "Takt uses IBM Plex Sans for interface text and IBM Plex Mono for code.",
			},
			{
				slug: "typography",
				name: "Typography",
				description:
					"The type scale pairs each font size with a line height for headings, body text, captions and code.",
			},
			{
				slug: "spacing",
				name: "Spacing",
				showDescription: true,
				description: "A four-pixel grid for the space inside and between elements.",
			},
		],
	},
	{
		title: "Brand",
		items: [
			{
				slug: "brand",
				name: "Brand assets",
				description: "The frontendista logo combines a symbol and a wordmark.",
			},
		],
	},
	{
		title: "Components",
		items: [
			{
				slug: "components",
				name: "Overview",
				description: "Takt components share the same color roles, type scale and spacing grid.",
			},
			{
				slug: "avatar",
				name: "Avatar",
				description: "An avatar identifies a person by their photo or initials.",
			},
			{
				slug: "badge",
				name: "Badge",
				description: "A badge shows the status or category of an item.",
			},
			{
				slug: "button",
				name: "Button",
				description: "A button triggers an action.",
			},
			{
				slug: "checkbox",
				name: "Checkbox",
				description: "Each checkbox represents an independent choice.",
			},
			{
				slug: "input",
				name: "Input",
				description: "A text input accepts a single line of text.",
			},
			{
				slug: "select",
				name: "Select",
				description: "A select field allows one choice from a list of options.",
			},
			{
				slug: "switch",
				name: "Switch",
				description: "A switch turns a setting on or off immediately.",
			},
			{
				slug: "tabs",
				name: "Tabs",
				description: "Tabs display one of several related views at a time.",
			},
			{
				slug: "tooltip",
				name: "Tooltip",
				description: "A tooltip explains a control on hover or keyboard focus.",
			},
		],
	},
];
export const pages = sections.flatMap((section) =>
	section.items.map((item) => ({
		showDescription: false,
		...item,
		section: section.title,
		href: "/" + item.slug,
	})),
);
