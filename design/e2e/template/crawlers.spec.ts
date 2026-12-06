import { type APIRequestContext, expect, test } from "@playwright/test";

import { expectNoAxeViolations } from "#e2e/axe";
import { pages } from "$/lib/pages";

// The tags contain absolute URLs with the origin of the site (`site` in
// astro.config.ts), not the origin of the test server. So the tests compare
// paths only.
const path = (url: string) => new URL(url).pathname;

/** The URLs of all sitemaps that the sitemap index lists. */
async function getSitemapUrls(request: APIRequestContext) {
	const response = await request.get("/sitemap-index.xml");
	expect(response.ok()).toBe(true);
	const index = await response.text();
	const sitemaps = Array.from(index.matchAll(/<loc>([^<]+)<\/loc>/g), ([, loc = ""]) => path(loc));
	expect(sitemaps.length).toBeGreaterThan(0);

	const urls: string[] = [];
	for (const sitemap of sitemaps) {
		const sitemapResponse = await request.get(sitemap);
		expect(sitemapResponse.ok(), sitemap).toBe(true);
		const text = await sitemapResponse.text();
		urls.push(...Array.from(text.matchAll(/<loc>([^<]+)<\/loc>/g), ([, loc = ""]) => loc));
	}
	return urls;
}

test("crawler reads robots.txt and finds the sitemap", async ({ request }) => {
	const response = await request.get("/robots.txt");

	expect(response.ok()).toBe(true);
	const robots = await response.text();
	expect(robots).toContain("User-agent: *");
	expect(robots).toMatch(/^Sitemap: https?:\/\/\S+\/sitemap-index\.xml$/m);
});

test("crawler finds the sitemap in the page head", async ({ page, request }) => {
	await page.goto("/");
	const href = await page.locator('head link[rel="sitemap"]').getAttribute("href");

	expect(href).toBe("/sitemap-index.xml");
	const response = await request.get(href ?? "");
	expect(response.ok()).toBe(true);
	expect(await response.text()).toContain("<sitemapindex");
});

test("sitemap lists each page with its canonical URL", async ({ request }) => {
	const urls = await getSitemapUrls(request);

	// No not-found page and no robots.txt.
	const paths = pages.map((page) => page.href);
	expect(urls.map(path)).toEqual(expect.arrayContaining(paths));
	expect(urls).toHaveLength(paths.length);
	for (const url of urls) {
		const response = await request.get(path(url));
		expect(response.ok(), url).toBe(true);
		expect(await response.text(), url).toContain(`rel="canonical" href="${url}"`);
	}
});

test("crawler finds the title, description, and URL of a page", async ({ page }) => {
	await page.goto("/colors");

	await expect(page).toHaveTitle("Colors · frontendista design system");
	const description = pages.find((item) => item.slug === "colors")?.description ?? "";
	await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
	await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
		"content",
		"Colors · frontendista design system",
	);
	await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
		"content",
		description,
	);
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/colors$/);
	await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", /\/colors$/);
	await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
});

test("search engines do not index the not-found page", async ({ page }) => {
	await page.goto("/this-page-does-not-exist");

	await expect(
		page.getByRole("heading", {
			name: "Page not found",
			level: 1,
		}),
	).toBeVisible();
	await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
	await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
	await expect(page.locator('meta[property="og:url"]')).toHaveCount(0);
	await expectNoAxeViolations(page);
});
