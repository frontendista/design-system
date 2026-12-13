/// <reference lib="dom" />
// The package code is for the browser. The tsconfig of the package has no DOM
// types, because the other files do not use them.

/** A theme of `theme.css`: the value of `data-theme`. */
export type Theme = "dark" | "light";

/**
 * The theme that the user selects. `"system"`: the page follows the system
 * theme. `localStorage` does not keep `"system"`: no saved theme means
 * `"system"`.
 */
export type ThemePreference = Theme | "system";

/** The `localStorage` key of the saved theme. */
const storageKey = "theme";

/**
 * The code of `themeScript`. The page runs it as text, without the other code
 * of this file:
 *
 * - It cannot use imports or other functions of this file. It gets values only
 *   as arguments.
 * - It has no named inner functions: a build with `keepNames` adds calls to a
 *   helper function outside of this function.
 * - It has no comments: a build that does not minify keeps them in the HTML.
 *
 * What it does:
 *
 * 1. The observer keeps the `theme-color` tags equal to the theme of the page.
 *    It changes only `media`, not `content`: React finds the tags by their
 *    `content` when it hydrates the page. When `<html>` has `data-theme`, a tag
 *    whose `media` selects a color scheme matches always (`all`) or never
 *    (`not all`). Without `data-theme`, the tag gets its original `media`
 *    (`systemMedia`) again.
 * 2. It sets `data-theme` to the saved theme. Then the observer updates the
 *    tags. When storage is not available, the page follows the system theme.
 * 3. It shows the theme that the user selects in another tab of the site
 *    (`storage` event; `key` is `null` when the other tab clears the storage).
 */
function restoreTheme(key: string) {
	const root = document.documentElement;
	const systemMedia = new Map<HTMLMetaElement, string>();

	new MutationObserver(() => {
		const theme = root.dataset["theme"];
		for (const tag of document.querySelectorAll<HTMLMetaElement>(
			'meta[name="theme-color"][media]',
		)) {
			const media = systemMedia.get(tag) ?? tag.media;
			systemMedia.set(tag, media);
			const scheme = /prefers-color-scheme:\s*(dark|light)/.exec(media)?.[1];
			if (scheme) {
				tag.media =
					theme !== "dark" && theme !== "light" ? media : scheme === theme ? "all" : "not all";
			}
		}
	}).observe(root, {
		attributes: true,
		attributeFilter: ["data-theme"],
	});

	try {
		const saved = localStorage.getItem(key);
		if (saved === "dark" || saved === "light") {
			root.dataset["theme"] = saved;
		}
	} catch {}

	addEventListener("storage", (event) => {
		if (event.key !== key && event.key !== null) {
			return;
		}
		if (event.newValue === "dark" || event.newValue === "light") {
			root.dataset["theme"] = event.newValue;
		} else {
			delete root.dataset["theme"];
		}
	});
}

/**
 * The inline script that shows the saved theme without a flash. Put it in
 * `<head>`, after the `theme-color` tags: it runs before the first paint.
 *
 * - It sets `data-theme` on `<html>` to the saved theme. Without a saved theme,
 *   the page follows the system theme.
 * - It keeps the `theme-color` tags (the title bar of an installed app, the
 *   toolbar of a mobile browser) equal to the theme of the page, also when
 *   `setThemePreference` changes it.
 * - It shows the theme that the user selects in another tab.
 */
export const themeScript = `(${restoreTheme.toString()})(${JSON.stringify(storageKey)})`;

/** The theme that the user selected, from `data-theme` on `<html>`. */
export function getThemePreference(): ThemePreference {
	const theme = document.documentElement.dataset["theme"];
	return theme === "dark" || theme === "light" ? theme : "system";
}

/**
 * Shows the theme on the page and saves it in `localStorage`. `"system"`
 * removes the saved theme: the page follows the system theme again.
 */
export function setThemePreference(preference: ThemePreference) {
	const root = document.documentElement;
	if (preference === "system") {
		delete root.dataset["theme"];
	} else {
		root.dataset["theme"] = preference;
	}
	try {
		if (preference === "system") {
			localStorage.removeItem(storageKey);
		} else {
			localStorage.setItem(storageKey, preference);
		}
	} catch {
		// Storage is not available: only the current page shows the theme.
	}
}

/**
 * Calls `listener` when the theme preference changes, also from another tab.
 * Returns the function that stops it. For example, the `subscribe` of
 * React's `useSyncExternalStore`.
 */
export function subscribeToThemePreference(listener: () => void) {
	const observer = new MutationObserver(listener);
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["data-theme"],
	});
	return () => {
		observer.disconnect();
	};
}
