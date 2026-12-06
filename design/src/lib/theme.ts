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

/**
 * Sets the theme of the page and of the browser UI. Transitions do not run, so
 * all colors change at the same time.
 */
function applyTheme(theme: Theme) {
	const stopTransitions = document.createElement("style");
	stopTransitions.textContent = "*,::before,::after{transition:none!important}";
	document.head.append(stopTransitions);
	document.documentElement.dataset["theme"] = theme;
	// Apply the new colors before the transitions start again.
	getComputedStyle(document.documentElement).getPropertyValue("color");
	requestAnimationFrame(() => {
		stopTransitions.remove();
	});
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
