import { getElement } from "$/lib/dom";
import { followSystemTheme, getTheme, saveTheme } from "$/lib/theme";

export function setupShell() {
	const root = document.documentElement;
	const theme = getElement("#theme", HTMLButtonElement);
	function updateThemeLabel() {
		const next = getTheme() === "dark" ? "light" : "dark";
		theme.title = `Switch to ${next} theme`;
		theme.setAttribute("aria-label", theme.title);
	}
	updateThemeLabel();
	followSystemTheme(updateThemeLabel);
	theme.addEventListener("click", () => {
		saveTheme(getTheme() === "light" ? "dark" : "light");
		updateThemeLabel();
	});

	const menu = getElement("#toggle-nav", HTMLButtonElement);
	const sidebar = getElement("#sidebar", HTMLElement);
	const main = getElement("main", HTMLElement);
	function setMenu(open: boolean) {
		menu.setAttribute("aria-expanded", String(open));
		menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
		menu.textContent = open ? "Close" : "Menu";
		root.toggleAttribute("data-nav-open", open);
		sidebar.toggleAttribute("data-open", open);
		main.inert = open;
		if (open) document.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest" });
	}
	menu.addEventListener("click", () => setMenu(!main.inert));
	matchMedia("(min-width: 801px)").addEventListener("change", () => setMenu(false));
	document.querySelector('[href="#main"]')?.addEventListener("click", () => setMenu(false));
	document.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest" });

	const dialog = getElement("#search", HTMLDialogElement);
	const field = getElement("input", HTMLInputElement, dialog);
	const resultList = getElement("[data-results]", HTMLElement, dialog);
	const empty = getElement("p", HTMLParagraphElement, resultList);
	const links = Array.from(resultList.querySelectorAll("a"));
	const find = getElement("#find", HTMLButtonElement);
	if (!/Mac|iPhone|iPad/.test(navigator.userAgent))
		getElement("kbd", HTMLElement, find).textContent = "Ctrl K";

	function results() {
		const query = field.value
			.trim()
			.toLowerCase()
			.replace(/^(colors|palette)\./, "")
			.replaceAll(" ", "");
		for (const link of links) {
			const base = link.dataset["base"];
			const label = link.textContent.toLowerCase().replaceAll(/\s/g, "");
			link.hidden =
				base !== undefined
					? !query ||
						!(link.dataset["tokenName"]?.toLowerCase().includes(query) || base.includes(query))
					: !label.includes(query);
		}
		empty.hidden = links.some((link) => !link.hidden);
	}
	function openSearch() {
		setMenu(false);
		field.value = "";
		results();
		dialog.showModal();
		resultList.scrollTo(0, 0);
		field.focus();
	}
	find.addEventListener("click", openSearch);
	field.addEventListener("input", results);
	getElement("[data-close]", HTMLButtonElement, dialog).addEventListener("click", () =>
		dialog.close(),
	);
	dialog.addEventListener("click", (event) => {
		if (event.target === dialog) dialog.close();
	});
	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && main.inert) {
			setMenu(false);
			menu.focus();
		}
		if (
			event.key.toLowerCase() === "k" &&
			(event.ctrlKey || event.metaKey) &&
			!document.querySelector("dialog[open]")
		) {
			event.preventDefault();
			openSearch();
		}
	});
	dialog.addEventListener("keydown", (event) => {
		const visible = links.filter((link) => !link.hidden);
		if (event.key === "Enter" && event.target === field) visible[0]?.click();
		if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
		event.preventDefault();
		const index = visible.findIndex((link) => link === document.activeElement);
		const next = index + (event.key === "ArrowDown" ? 1 : -1);
		(visible[next] ?? field).focus();
	});
}
