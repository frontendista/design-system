import { site } from "$/config/site";

type Theme = "dark" | "light";

const storageKey = "theme";
const lightQuery = "(prefers-color-scheme: light)";

/** The theme of the page: `data-theme` on `<html>` (`@frontendista/design-system/theme.css`). */
export function getTheme(): Theme {
	return document.documentElement.dataset["theme"] === "light" ? "light" : "dark";
}

function getSavedTheme() {
	try {
		const theme = localStorage.getItem(storageKey);
		return theme === "dark" || theme === "light" ? theme : undefined;
	} catch {
		return undefined;
	}
}

function applyTheme(theme: Theme) {
	document.documentElement.dataset["theme"] = theme;
}

function setBrowserColor(theme: Theme) {
	for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
		meta.content = site.themeColor[theme];
	}
}

/** Saves the theme that the user selects. The page then ignores the system theme. */
export function saveTheme(theme: Theme) {
	applyTheme(theme);
	setBrowserColor(theme);
	try {
		localStorage.setItem(storageKey, theme);
	} catch {
		// The current page still uses the selected theme.
	}
}

/**
 * Follows changes of the system theme while the user has not selected a theme.
 * The inline script of the page layout sets the first theme.
 */
export function followSystemTheme(onChange: () => void) {
	matchMedia(lightQuery).addEventListener("change", (event) => {
		if (getSavedTheme()) return;
		applyTheme(event.matches ? "light" : "dark");
		onChange();
	});
}
