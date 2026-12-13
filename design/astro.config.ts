import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import browserslistToEsbuild from "browserslist-to-esbuild";

import { siteOrigin } from "./src/config/origin";
import { buildDirs } from "./src/integrations/build-dirs";
import { localServer } from "./src/integrations/local-server";
import { stylex } from "./src/integrations/stylex";
import vercel from "./vercel.json" with { type: "json" };

// Hashed build assets. `vercel.json` caches `/assets/(.*)` as immutable, so keep
// the two in sync, and do not put files without a hash in `public/assets/`.
const assetsDir = "assets";

export default defineConfig({
	site: siteOrigin,
	output: "static",
	devToolbar: { enabled: false },
	// `/colors`, not `/colors/`. Vercel matches this with `cleanUrls`.
	trailingSlash: "never",
	build: {
		format: "file",
		assets: assetsDir,
	},
	integrations: [
		buildDirs({ vercelOutputDirectory: vercel.outputDirectory }),
		stylex(),
		localServer({ headerRules: vercel.headers }),
		sitemap(),
	],
	vite: {
		build: {
			// The supported browsers: `browserslist` in package.json. The StyleX plugin
			// reads it itself. Vite does not, so convert it for the CSS that Vite
			// minifies (for example, the reset and the theme of the design system).
			cssTarget: browserslistToEsbuild(),
			// Do not inline assets as `data:` URLs: the CSP blocks `data:` fonts and scripts.
			assetsInlineLimit: 0,
			rolldownOptions: {
				output: {
					// All environments: the prerender build writes the page CSS.
					assetFileNames: `${assetsDir}/[hash][extname]`,
				},
			},
		},
		environments: {
			client: {
				build: {
					rolldownOptions: {
						output: {
							entryFileNames: `${assetsDir}/[hash].js`,
							chunkFileNames: `${assetsDir}/[hash].js`,
							assetFileNames: `${assetsDir}/[hash][extname]`,
						},
					},
				},
			},
		},
	},
});
