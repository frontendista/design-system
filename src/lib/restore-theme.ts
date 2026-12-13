/// <reference lib="dom" />
// The package code is for the browser. The tsconfig of the package has no DOM
// types, because the other files do not use them.

/** The `localStorage` key of the saved theme. */
export const storageKey = "theme";

/**
 * The source of `themeScript` (`theme-script.ts`). Apps use `themeScript`:
 * `pnpm theme-script` minifies this function. The page runs it as text,
 * without the other code of the package: it cannot use imports or other
 * functions, and it gets values only as arguments.
 */
export function restoreTheme(key: string) {
	const root = document.documentElement;
	// The original `media` of each `theme-color` tag, before this code changes it.
	const systemMedia = new Map<HTMLMetaElement, string>();

	// Keeps the `theme-color` tags equal to the theme of the page. The code
	// changes only `media`, not `content`: React finds the tags by their
	// `content` when it hydrates the page. When `<html>` has `data-theme`, a tag
	// whose `media` selects a color scheme matches always (`all`) or never
	// (`not all`). Without `data-theme`, the tag gets its original `media` again.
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

	// The saved theme. The observer above then updates the `theme-color` tags.
	try {
		const saved = localStorage.getItem(key);
		if (saved === "dark" || saved === "light") {
			root.dataset["theme"] = saved;
		}
	} catch {
		// Storage is not available: the page follows the system theme.
	}

	// The user selects a theme in another tab of the site. `key` is `null` when
	// the other tab clears the storage.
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
