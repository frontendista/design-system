/// <reference lib="dom" />
// The package code is for the browser. The tsconfig of the package has no DOM
// types, because the other files do not use them.

import { storageKey } from "./restore-theme.ts";

export { themeScript } from "./theme-script.ts";

/** A theme of `theme.css`: the value of `data-theme`. */
export type Theme = "dark" | "light";

/**
 * The theme that the user selects. `"system"`: the page follows the system
 * theme. `localStorage` does not keep `"system"`: no saved theme means
 * `"system"`.
 */
export type ThemePreference = Theme | "system";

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
