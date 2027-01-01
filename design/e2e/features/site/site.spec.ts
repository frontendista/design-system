import { readdirSync, readFileSync } from "node:fs";

import { test, expect } from "@playwright/test";
import { expectNoAxeViolations } from "#e2e/axe";

test("the typography guide loads IBM Plex Sans and Mono", async ({ page }) => {
	await page.goto("/typography");
	const main = page.getByRole("main");
	const heading = main.getByRole("heading", { level: 1 });
	const code = main.getByText("colors.accentContent", { exact: true });
	await expect(heading).toHaveCSS("font-family", /^"IBM Plex Sans",/);
	await expect(code).toHaveCSS("font-family", /^"IBM Plex Mono",/);

	// A computed font stack alone cannot tell us whether the web fonts loaded.
	const loaded = await page.evaluate(async () => {
		await document.fonts.ready;
		return Array.from(document.fonts)
			.filter((face) => face.status === "loaded")
			.map((face) => face.family);
	});
	expect(loaded).toEqual(expect.arrayContaining(["IBM Plex Sans", "IBM Plex Mono"]));
});

test("type samples match their labels and scale with the root size", async ({ page }) => {
	await page.goto("/typography");
	await expectNoAxeViolations(page);
	const samples = page.locator("[data-type]");
	await expect(samples).toHaveCount(9);
	for (const scale of [1, 2]) {
		await page.evaluate((factor) => {
			document.documentElement.style.fontSize = factor * 100 + "%";
		}, scale);
		const metrics = await samples.evaluateAll(
			(elements, factor) =>
				elements.map((element) => {
					const style = getComputedStyle(element);
					const size = Number.parseFloat(style.fontSize) / factor;
					const line = Math.round(Number.parseFloat(style.lineHeight) / factor);
					return {
						label: element
							.closest("dd")
							?.previousElementSibling?.querySelector("span")
							?.textContent?.trim(),
						rendered: `${size}/${line} px · ${style.fontWeight}`,
					};
				}),
			scale,
		);
		for (const metric of metrics) {
			expect(metric.rendered).toBe(metric.label);
		}
	}
});

test("spacing samples match the scale at both root sizes", async ({ page }) => {
	await page.goto("/spacing");
	await expectNoAxeViolations(page);
	const samples = page.locator("[data-space]");
	const sizes = [4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64];
	for (const scale of [1, 2]) {
		await page.evaluate((factor) => {
			document.documentElement.style.fontSize = factor * 100 + "%";
		}, scale);
		const widths = await samples.evaluateAll((elements) =>
			elements.map((element) => element.getBoundingClientRect().width),
		);
		expect(widths).toEqual(sizes.map((size) => size * scale));
	}
});

for (const guide of ["typography", "spacing"]) {
	test(`${guide} samples reflow at 320 CSS pixels`, async ({ page }) => {
		await page.setViewportSize({
			width: 320,
			height: 800,
		});
		await page.goto("/" + guide);
		await page.evaluate(() => document.fonts.ready);
		const width = () => page.evaluate(() => document.documentElement.scrollWidth);
		expect(await width()).toBe(320);
		await page.evaluate(() => {
			document.documentElement.style.fontSize = "200%";
		});
		expect(await width()).toBe(320);
		await page.evaluate(() => {
			document.documentElement.style.removeProperty("font-size");
			for (const element of document.querySelectorAll("body, body *")) {
				if (element instanceof HTMLElement) {
					element.style.lineHeight = "1.5";
					element.style.letterSpacing = "0.12em";
					element.style.wordSpacing = "0.16em";
					if (element instanceof HTMLParagraphElement) {
						element.style.marginBlockEnd = "2em";
					}
				}
			}
		});
		expect(await width()).toBe(320);
	});
}

test("follow the introduction, switch themes and inspect a swatch", async ({ page, context }) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.emulateMedia({ colorScheme: "dark" });
	await page.goto("/");
	await expect(page).toHaveTitle("Takt · frontendista");
	await expect(page.getByRole("heading", { level: 1 })).toHaveText("Takt.");
	await expectNoAxeViolations(page);
	await page.getByRole("button", { name: "Switch to light theme" }).click();
	await expectNoAxeViolations(page);
	await page
		.getByRole("main")
		.getByRole("link", { name: /^Colors Color scales/ })
		.click();
	await expect(page.getByRole("button", { name: "Switch to dark theme" })).toBeVisible();
	await expectNoAxeViolations(page);
	const chip = page.getByRole("button", { name: "Magenta 700" });
	await chip.click();
	const dialog = page.getByRole("dialog");
	await expect(dialog.getByText("colors.accent", { exact: true })).toBeVisible();
	await expect(dialog.getByText("#ff24e5")).toBeVisible();
	await expectNoAxeViolations(page);
	await dialog.getByRole("button", { name: "Copy role" }).click();
	await expect(dialog.getByRole("status")).toContainText("Copied");
	expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("colors.accent");
	await page.keyboard.press("Escape");
	await expect(chip).toBeFocused();
	await page.keyboard.press("ArrowRight");
	await expect(page.getByRole("button", { name: "Magenta 800" })).toBeFocused();
});

test("search by page and role from the keyboard", async ({ page }) => {
	await page.goto("/");
	await page.getByRole("button", { name: /^Search/ }).click();
	const input = page.getByRole("searchbox");
	await expect(input).toBeFocused();
	await expectNoAxeViolations(page);
	await input.fill("not here");
	await expect(page.getByText(/No results/)).toBeVisible();
	await input.fill("colors.warningContent");
	await input.press("Enter");
	await expect(
		page.getByRole("dialog").getByText("colors.warningContent", { exact: true }),
	).toBeVisible();
	await expectNoAxeViolations(page);
	await page.keyboard.press("Escape");
	await expect(page).toHaveURL("/colors");
	await page.keyboard.press("Control+k");
	await input.fill("Button");
	await input.press("ArrowDown");
	await page.keyboard.press("Enter");
	await expect(page).toHaveURL("/button");
	const button = page.getByRole("button", { name: "Bookmark" });
	await button.click();
	await expect(button).toHaveAttribute("aria-pressed", "true");
	await expectNoAxeViolations(page);
});

test("navigate to the component index and try the tabs", async ({ page, isMobile }) => {
	await page.goto("/");
	if (isMobile) {
		await page.getByRole("button", { name: "Open menu" }).click();
		await expectNoAxeViolations(page);
	}
	await page
		.getByRole("navigation", { name: "Documentation" })
		.getByRole("link", { name: "Overview" })
		.click();
	await expect(page).toHaveURL("/components");
	await expectNoAxeViolations(page);
	await page
		.getByRole("main")
		.getByRole("link", { name: /^Tabs / })
		.click();
	await page.getByRole("tab", { name: "Overview" }).press("ArrowRight");
	await expect(page.getByRole("tabpanel")).toHaveText("All 14 checks passed.");
	await expectNoAxeViolations(page);
});

test("the header and brand page follow the selected theme", async ({ page }) => {
	await page.goto("/");
	for (const scheme of ["light", "dark"] as const) {
		await page.emulateMedia({ colorScheme: scheme });
		const ink = scheme === "light" ? "black" : "white";
		const icons = await page
			.locator('link[rel="icon"]')
			.evaluateAll((links) =>
				links
					.filter((link) => link instanceof HTMLLinkElement && matchMedia(link.media).matches)
					.map((link) => link.getAttribute("href")),
			);
		expect(icons).toEqual([`/brand/favicon-${ink}.svg`]);
		await expect(
			page.locator(`main img[src="/brand/construction${scheme === "light" ? "" : "-white"}.svg"]`),
		).toBeVisible();
	}
	await page.getByRole("link", { name: /^Brand assets The frontendista/ }).click();
	await expect(page).toHaveURL("/brand");
	await expect(page.getByRole("heading", { level: 1 })).toHaveText("Brand assets");
	for (const theme of ["light", "dark"]) {
		if ((await page.locator("html").getAttribute("data-theme")) !== theme)
			await page.locator("#theme").click();
		const ink = theme === "light" ? "black" : "white";
		const logo = page.locator(`img[src="/brand/logo-${ink}.svg"]:visible`);
		await expect(logo).toHaveCount(2);
		await expect(page.locator(`main img[src="/brand/logo-on-${theme}.svg"]:visible`)).toHaveCount(
			1,
		);
		await expect(page.locator("header img:visible")).toHaveCount(1);
		for (const asset of ["symbol", "app-icon", "favicon", "construction"]) {
			const mono = asset === "construction" && ink === "black" ? asset : asset + "-" + ink;
			const gradient = asset === "construction" ? "construction-color" : asset;
			for (const file of [mono, gradient]) {
				await expect(page.locator(`main img[src="/brand/${file}.svg"]:visible`)).toHaveCount(
					asset === "favicon" ? 3 : 1,
				);
			}
		}
		await expectNoAxeViolations(page);
	}
	await page.setViewportSize({
		width: 320,
		height: 640,
	});
	await expect(page.locator('header img[src="/brand/symbol-white.svg"]')).toBeVisible();
	await expect(page.locator('main img[src="/brand/logo-on-dark.svg"]')).toBeVisible();
	await page.locator("#theme").click();
	await expect(page.locator('header img[src="/brand/symbol-black.svg"]')).toBeVisible();
	await expect(page.locator('header img[alt="frontendista"]:visible')).toHaveCount(0);
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("the favicon keeps the sun separate from the band at small sizes", async ({ page }) => {
	await page.goto("/brand");
	const sizes = await page
		.locator('main img[src^="/brand/favicon-"]:visible')
		.evaluateAll((images) => images.map((image) => image.clientWidth));
	expect(sizes).toEqual([16, 32, 48]);
	const gradientSizes = await page
		.locator('main img[src="/brand/favicon.svg"]:visible')
		.evaluateAll((images) => images.map((image) => image.clientWidth));
	expect(gradientSizes).toEqual(sizes);

	// Check both monochrome variants and the optional gradient download.
	const samples = await page.locator('main a[download][href^="/brand/favicon"]').evaluateAll(
		async (links, widths) =>
			Promise.all(
				links.flatMap((link) =>
					widths.map(async (size) => {
						if (!(link instanceof HTMLAnchorElement)) throw new Error("Expected a favicon link");
						const image = new Image(size, size);
						image.src = link.href;
						await image.decode();
						const canvas = document.createElement("canvas");
						canvas.width = canvas.height = size;
						const context = canvas.getContext("2d");
						if (!context) throw new Error("Cannot measure the favicon");
						context.drawImage(image, 0, 0, size, size);
						const corner = context.getImageData(0, 0, 1, 1).data[3];
						// The middle row crosses the band on both sides of the sun.
						const row = size / 2;
						const pixels = context.getImageData(0, row, size, 1).data;
						// Only the black tile has white artwork. The gradient has black artwork.
						const whiteArtwork = link.pathname.endsWith("favicon-black.svg");
						const runs: number[] = [];
						let width = 0;
						for (let i = 0; i < pixels.length; i += 4) {
							const bright = Math.max(...pixels.slice(i, i + 3)) >= 128;
							if (bright === whiteArtwork) width += 1;
							else if (width > 0) {
								runs.push(width);
								width = 0;
							}
						}
						if (width > 0) runs.push(width);
						return {
							size,
							runs,
							corner,
							tile: pixels[3],
						};
					}),
				),
			),
		sizes,
	);
	expect(samples).toHaveLength(3 * sizes.length);
	for (const { size, runs, corner, tile } of samples) {
		expect(corner).toBeLessThan(128);
		expect(tile).toBe(255);
		expect(runs).toHaveLength(3);
		// The 26-unit strokes use the original 93% scale and fit the tile at 80%.
		const stroke = (size * 26 * 0.93 * 0.8) / 120;
		for (const [index, width] of runs.entries()) {
			const expected = index === 2 ? stroke / Math.cos((31 * Math.PI) / 180) : stroke;
			expect(Math.abs(width - expected)).toBeLessThanOrEqual(1);
		}
	}
});

test("every brand download matches its source SVG", async ({ page, request }) => {
	await page.goto("/brand");
	const links = await page
		.locator("main a[download]")
		.evaluateAll((items) => items.map((item) => item.getAttribute("href")));
	const files = readdirSync("../brand").filter((file) => file.endsWith(".svg"));
	expect(links).toHaveLength(files.length);
	expect(links).toEqual(expect.arrayContaining(files.map((file) => "/brand/" + file)));
	for (const file of files) {
		const response = await request.get("/brand/" + file);
		expect(response.ok(), file).toBe(true);
		expect(await response.text(), file).toBe(readFileSync("../brand/" + file, "utf8"));
	}
});

test("download the Gravity Well symbol and continue to the component index", async ({ page }) => {
	await page.goto("/brand");
	await expectNoAxeViolations(page);
	const download = page.waitForEvent("download");
	await page.getByRole("link", { name: "Gradient – Download symbol SVG" }).click();
	expect((await download).suggestedFilename()).toBe("frontendista-symbol.svg");
	await page
		.getByRole("navigation", { name: "Adjacent pages" })
		.getByRole("link", { name: "Next Components" })
		.click();
	await expect(page).toHaveURL("/components");
	await expectNoAxeViolations(page);
});

test("removed guides are absent from search and routing", async ({ page }) => {
	await page.goto("/");
	await page.getByRole("button", { name: /^Search/ }).click();
	for (const slug of ["icons", "motion"]) {
		await page.getByRole("searchbox").fill(slug);
		await expect(page.getByText(/No results/)).toBeVisible();
		const response = await page.request.get("/" + slug);
		expect(response.status()).toBe(404);
	}
});

test("the font guide loads script fonts on demand", async ({ page }) => {
	await page.goto("/font");
	const loadedFonts = () =>
		page.evaluate(async () => {
			await document.fonts.ready;
			return Array.from(document.fonts)
				.filter((face) => face.status === "loaded")
				.map((face) => face.family);
		});
	const initial = await loadedFonts();
	expect(initial).toContain("IBM Plex Serif");
	expect(initial).not.toContain("IBM Plex Sans Arabic");
	await page.locator("summary").filter({ hasText: "Arabic" }).click();
	const sample = page.getByText("أهلاً بالعالم");
	await expect(sample).toBeVisible();
	await expect(sample).toHaveCSS("direction", "rtl");
	await expect.poll(loadedFonts).toContain("IBM Plex Sans Arabic");
	await expectNoAxeViolations(page);
});
