// Each foreground owns its contrast requirement. Derive the reverse lookup
// from that list so a surface and its foreground cannot disagree.
export const roles = {};

function add(name, base, purpose, usage) {
	if (Object.hasOwn(roles, name)) throw new Error(`Duplicate color role ${name}`);
	roles[name] = {
		base,
		purpose,
		...usage,
	};
}

function states(name, hue, steps, purpose, usage) {
	const group = {
		default: name,
		hover: name + "Hover",
		active: name + "Active",
	};
	for (const [index, [state, key]] of Object.entries(group).entries()) {
		add(key, hue + steps[index], purpose, {
			...usage,
			state,
			states: group,
		});
	}
	return Object.values(group);
}

const neutral = ["background", "surface", "surfaceHover", "surfaceActive"];
const fills = [];

add("primary", "black", "Fixed black for brand artwork.", {
	kind: "brand",
	avoid: "Use background for the page and accent for the main action.",
});
add(
	"background",
	{
		dark: "black",
		light: "paper",
	},
	"Page behind the interface.",
	{
		kind: "surface",
	},
);
add("contentOnFill", "black", "Text and icons on solid fills.", {
	kind: "content",
	on: fills,
	minimumContrast: 4.5,
});
add(
	"focusRing",
	"magenta900",
	"Keyboard focus outside the control. Leave a gap that shows the surrounding surface.",
	{
		kind: "indicator",
		on: neutral,
		minimumContrast: 3,
	},
);

const intents = {
	neutral: ["ink", "Standard controls and content"],
	accent: ["magenta", "Main actions and links"],
	success: ["green", "Successful results"],
	warning: ["amber", "Conditions that need attention"],
	danger: ["red", "Errors and destructive actions"],
	info: ["blue", "Informational messages"],
};

for (const [intent, [hue, purpose]] of Object.entries(intents)) {
	const ink = intent === "neutral";
	const surfaces = states(
		ink ? "surface" : intent + "Subtle",
		hue,
		[100, 200, 300],
		`${purpose}. Subtle background.`,
		{
			kind: "surface",
			intent,
			avoid: "Use contentOnFill only on a solid fill.",
		},
	);
	const on = ink ? neutral : [...neutral, ...surfaces];
	if (ink)
		add("divider", "ink350", "Decorative separation.", {
			kind: "decoration",
			avoid: "Use border for an edge that identifies a control.",
		});
	states(
		ink ? "border" : intent + "Border",
		hue,
		[400, 500, 600],
		`${purpose}. Control boundary.`,
		{
			kind: "border",
			intent,
			on,
			minimumContrast: 3,
		},
	);
	if (ink)
		add("contentTertiary", "ink650", "Hints and supporting details.", {
			kind: "content",
			intent,
			on,
			minimumContrast: 4.5,
		});
	fills.push(
		...states(intent, hue, [700, 800, 850], `${purpose}. Solid background.`, {
			kind: "fill",
			intent,
			avoid: "Use contentOnFill for labels and icons. Use a content role for colored text.",
		}),
	);
	add(
		ink ? "contentSecondary" : intent + "Content",
		hue + "900",
		`${purpose}. Secondary text and icons.`,
		{
			kind: "content",
			intent,
			on,
			minimumContrast: 4.5,
		},
	);
	add(
		ink ? "contentPrimary" : intent + "ContentStrong",
		hue + "1000",
		`${purpose}. Strong text and icons.`,
		{
			kind: "content",
			intent,
			on,
			minimumContrast: 7,
		},
	);
}

for (const [name, role] of Object.entries(roles)) {
	if (role.kind !== "surface" && role.kind !== "fill") continue;
	role.pairs = Object.fromEntries(
		Object.entries(roles)
			.filter(([, other]) => other.on?.includes(name))
			.map(([key, other]) => [
				key,
				{
					kind: other.kind,
					minimumContrast: other.minimumContrast,
				},
			]),
	);
}
