import { minifySync } from "oxc-minify";
import { restoreTheme, storageKey } from "@frontendista/design-system/restore-theme";

/**
 * The code of `themeScript`: `restoreTheme` with the storage key, minified.
 * The apps put it in the HTML as it is: their builds do not minify it.
 */
export function buildThemeScript() {
	const source = `(${restoreTheme.toString()})(${JSON.stringify(storageKey)})`;
	const { code, errors } = minifySync("theme-script.js", source, {
		// The browsers that `light-dark()` of the theme needs (README.md).
		compress: { target: ["chrome123", "firefox120", "safari17.5"] },
	});
	if (errors.length > 0) {
		throw new Error(errors.map((error) => error.message).join("\n"));
	}
	return code.trim().replace(/;$/, "");
}
