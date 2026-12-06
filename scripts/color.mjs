import { roles } from "./color-roles.mjs";

const [name, background, extra] = process.argv.slice(2);
if (extra !== undefined) {
	console.error("Use pnpm color [role] [background].");
	process.exitCode = 1;
} else if (name !== undefined && !Object.hasOwn(roles, name)) {
	console.error(`Unknown role "${name}". Run pnpm color for the full registry.`);
	process.exitCode = 1;
} else if (background !== undefined && !roles[name].on?.includes(background)) {
	console.error(
		`No approved pair for ${name} on ${background}. Run pnpm color ${name} to check its use.`,
	);
	process.exitCode = 1;
} else {
	const result = background
		? {
				foreground: name,
				background,
				minimumContrast: roles[name].minimumContrast,
			}
		: name
			? { [name]: roles[name] }
			: roles;
	process.stdout.write(JSON.stringify(result, null, 2) + "\n");
}
