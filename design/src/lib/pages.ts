export const sections = [
	{
		title: "Foundations",
		items: [
			{
				slug: "",
				name: "Introduction",
				description: "The visual language and building blocks of frontendista.",
			},
			{
				slug: "colors",
				name: "Colors",
				description:
					"Explore the six color scales. Select a swatch to inspect its tokens and copy its values.",
			},
			{
				slug: "typography",
				name: "Typography",
				description: "A working type scale for headings, body text, and code.",
			},
			{
				slug: "spacing",
				name: "Spacing",
				description: "A four-pixel grid for the space inside and between elements.",
			},
			{
				slug: "motion",
				name: "Motion",
				description: "Try different timings for small changes in the interface.",
			},
		],
	},
	{
		title: "Brand",
		items: [
			{
				slug: "brand",
				name: "Brand assets",
				description: "A first look at the frontendista symbol and wordmark.",
			},
			{
				slug: "icons",
				name: "Icons",
				description:
					"A set of line icons for navigation and common actions. Select an icon to copy its SVG.",
			},
		],
	},
	{
		title: "Components",
		items: [
			{
				slug: "components",
				name: "Overview",
				description: "Choose a component to try its behavior and inspect its states.",
			},
			{
				slug: "avatar",
				name: "Avatar",
				description: "Identify a person with a photo or initials.",
			},
			{
				slug: "badge",
				name: "Badge",
				description: "Show a status or category beside the item it describes.",
			},
			{
				slug: "button",
				name: "Button",
				description: "Start an action with a clear label.",
			},
			{
				slug: "checkbox",
				name: "Checkbox",
				description: "Choose one or more options in a form.",
			},
			{
				slug: "input",
				name: "Input",
				description: "Enter and edit a single line of text.",
			},
			{
				slug: "select",
				name: "Select",
				description: "Choose one item from a list of options.",
			},
			{
				slug: "switch",
				name: "Switch",
				description: "Turn a setting on or off immediately.",
			},
			{
				slug: "tabs",
				name: "Tabs",
				description: "Switch between related views in the same space.",
			},
			{
				slug: "tooltip",
				name: "Tooltip",
				description: "Show a short explanation on hover or keyboard focus.",
			},
		],
	},
];
export const pages = sections.flatMap((section) =>
	section.items.map((item) => ({
		...item,
		section: section.title,
		href: "/" + item.slug,
	})),
);
