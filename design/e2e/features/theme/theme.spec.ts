import { expect, test } from "@playwright/test";

import { expectNoAxeViolations } from "#e2e/axe";

// `colors.background`: `palette.paper` in the light theme, `palette.black` in the dark theme.
const paper = "rgb(250, 248, 250)";
const black = "rgb(0, 0, 0)";

test("the page follows the system theme until the user selects a theme", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/colors");
	const root = page.locator("html");
	await expect(root).toHaveAttribute("data-theme", "light");
	await expect(root).toHaveCSS("background-color", paper);

	await page.emulateMedia({ colorScheme: "dark" });
	await expect(root).toHaveAttribute("data-theme", "dark");
	await expect(root).toHaveCSS("background-color", black);
	await expectNoAxeViolations(page);

	await page.getByRole("button", { name: "Switch to light theme" }).click();
	await expect(root).toHaveCSS("background-color", paper);
	await expect(page.locator('meta[name="theme-color"]').last()).toHaveAttribute(
		"content",
		"#faf8fa",
	);
	await expectNoAxeViolations(page);

	// The selected theme stays on the next pages, also when the system theme changes.
	await page.goto("/button");
	await page.emulateMedia({ colorScheme: "dark" });
	await expect(root).toHaveAttribute("data-theme", "light");
	await expect(root).toHaveCSS("background-color", paper);
	await expect(page.getByRole("button", { name: "Switch to dark theme" })).toBeVisible();
});
