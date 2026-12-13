import assert from "node:assert/strict";
import { test } from "node:test";
import { themeScript } from "@frontendista/design-system/theme";
import { buildThemeScript } from "./theme-script.mjs";

test("the theme script is the minified code of restore-theme.ts (run pnpm theme-script)", () => {
	assert.equal(themeScript, buildThemeScript());
});
