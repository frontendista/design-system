import { defineConfig } from "oxfmt";
import config from "@frontendista/config/oxfmt";

// The shared format rules are in `@frontendista/config`. Do not change them here.
export default defineConfig({
	...config,
	// Third-party skills and their lockfile, installed by the skills CLI. The
	// lockfile stores a hash of each skill, so do not reformat them.
	ignorePatterns: [...(config.ignorePatterns ?? []), ".agents/**", "skills-lock.json"],
});
