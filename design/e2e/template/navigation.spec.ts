import { expect, test } from "@playwright/test";

test("user opens an unknown URL and goes back to the home page", async ({ page }) => {
	const response = await page.goto("/this-page-does-not-exist");

	expect(response?.status()).toBe(404);
	await expect(page).toHaveTitle("Page not found · frontendista design system");
	await expect(
		page.getByRole("heading", {
			name: "Page not found",
			level: 1,
		}),
	).toBeVisible();

	await page.getByRole("link", { name: "Return to the introduction" }).click();

	await expect(page).toHaveURL("/");
	await expect(page.getByRole("heading", { level: 1 })).toHaveText("Design system.");
});

// `trailingSlash: "never"` in astro.config.ts, and `trailingSlash: false` in
// vercel.json. The search links to the colors page have a query (`?token=`).
test("links on the pages have no trailing slash and no file extension", async ({ page }) => {
	for (const url of ["/", "/colors", "/button", "/this-page-does-not-exist"]) {
		await page.goto(url);
		const paths = await page
			.locator("a[href^='/']")
			.evaluateAll((links) =>
				links.map((link) => new URL(link.getAttribute("href") ?? "", location.origin).pathname),
			);

		expect(paths.length, url).toBeGreaterThan(0);
		for (const path of paths) {
			expect(path, url).toMatch(/^\/$|^\/[^#?]*[^/#?]$/);
			expect(path, url).not.toMatch(/\.html$/);
		}
	}
});
