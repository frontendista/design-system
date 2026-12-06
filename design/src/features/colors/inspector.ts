import { getElement } from "$/lib/dom";
import { getTheme } from "$/lib/theme";

export function setupInspector(container: HTMLElement) {
	setupSwatchKeys(getElement("[data-chart]", HTMLElement, container));
	const dialog = getElement("dialog", HTMLDialogElement, container);
	const sample = getElement("[data-sample]", HTMLElement, container);
	const heading = getElement("#token-title", HTMLElement, container);
	const purpose = getElement("[data-purpose]", HTMLElement, container);
	const feedback = getElement("[data-feedback]", HTMLElement, container);
	const pairs = getElement("[data-pairs]", HTMLElement, container);

	const fields = container.querySelectorAll<HTMLElement>("[data-copy]");
	for (const field of fields) {
		field.querySelector("button")?.addEventListener("click", () => {
			const code = field.querySelector("code");
			if (!code) return;
			feedback.textContent = "";
			void copyValue(code, feedback);
		});
	}

	const requested = new URLSearchParams(location.search).get("token");
	for (const swatch of container.querySelectorAll<HTMLButtonElement>("button[data-token]")) {
		const token = swatch.dataset["token"];
		swatch.addEventListener("click", () => {
			const template = document.getElementById(`token-${token}`);
			if (!token || !(template instanceof HTMLTemplateElement)) return;
			const data = template.dataset;
			const theme = getTheme();
			const srgb = data[theme + "Srgb"];
			const p3 = data[theme + "P3"];
			sample.style.backgroundColor = data["color"] ?? "";
			heading.textContent = swatch.getAttribute("aria-label") ?? token;
			purpose.textContent = data["purpose"] ?? "";
			feedback.textContent = "";
			const values = [
				"colors." + token,
				"palette." + data[theme + "Base"],
				srgb,
				p3 === srgb ? "" : p3,
			];
			fields.forEach((field, index) => {
				const code = field.querySelector("code");
				field.hidden = !values[index];
				if (code) code.textContent = values[index] ?? "";
			});
			pairs.replaceChildren(template.content.cloneNode(true));
			dialog.showModal();
			dialog.scrollTop = 0;
		});
		if (token === requested) {
			swatch.focus();
			swatch.click();
			dialog.addEventListener(
				"close",
				() => {
					const url = new URL(location.href);
					url.searchParams.delete("token");
					history.replaceState(history.state, "", url);
				},
				{ once: true },
			);
		}
	}
}

async function copyValue(code: HTMLElement, feedback: Element) {
	try {
		await navigator.clipboard.writeText(code.textContent ?? "");
		feedback.textContent = "Copied to clipboard.";
	} catch {
		window.getSelection()?.selectAllChildren(code);
		feedback.textContent = "Copy the selected value manually.";
	}
}

// Keep all six scales in one tab stop. A pointer selection also sets the entry point.
function setupSwatchKeys(chart: HTMLElement) {
	const swatches = Array.from(chart.querySelectorAll("button"));
	const columns = chart.querySelector("[role=group]")?.querySelectorAll("button").length;
	if (!columns) return;
	const offsets: Record<string, number> = {
		ArrowLeft: -1,
		ArrowRight: 1,
		ArrowUp: -columns,
		ArrowDown: columns,
	};
	for (const [index, swatch] of swatches.entries()) {
		swatch.addEventListener("focus", () => {
			for (const cell of swatches) cell.tabIndex = cell === swatch ? 0 : -1;
		});
		swatch.addEventListener("keydown", (event) => {
			const offset = offsets[event.key];
			if (offset === undefined) return;
			event.preventDefault();
			swatches[index + offset]?.focus();
		});
	}
}
