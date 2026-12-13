# Frontendista design system

The brand identity and design decisions for Frontendista. See [DESIGN.md](DESIGN.md).

## Setup

```sh
mise install
pnpm install --frozen-lockfile
```

## Design site

The [Astro site](design/) is a private workspace package based on `frontendista/astro-template`. Run these commands from the repository root.

| Command             | Purpose                                                                         |
| ------------------- | ------------------------------------------------------------------------------- |
| `pnpm check`        | Check the format, lint rules, types, color tests and unused code.               |
| `pnpm design`       | Start the site at [localhost:4321](http://localhost:4321).                      |
| `pnpm design:check` | Check Astro templates and TypeScript.                                           |
| `pnpm design:build` | Build the static site in `design/.dist/prod/output`.                            |
| `pnpm design:test`  | Build and test the site with Playwright and axe on desktop and mobile Chromium. |

The browser tests require Chromium for the pinned Playwright version. Run `pnpm --dir design exec playwright install chromium` if it is missing.

The [page list](design/src/lib/pages.ts) supplies navigation and search. Use Ctrl+K or Cmd+K to find a page, semantic role, or palette step. For example, search for `warningContent` or `amber900`. The site uses StyleX with the tokens, reset and theme stylesheet of this package. The color explorer uses the same palette and role registry as the StyleX generator. Pages marked **Preview** contain draft examples. They do not define new library tokens or component exports.

The site follows the system theme. The theme button saves the selected theme in `localStorage` and sets `data-theme` on `<html>`.

### Hosting

The production origin is `https://dsgn.frontendista.cz`. For Vercel, use `design` as the project root and include source files outside that directory. The build reads the shared workspace lockfile and the color model in `scripts/`. Use `pnpm build` in the project root. [The Vercel configuration](design/vercel.json) specifies the output directory, clean URLs and response headers. Attach the custom domain to the project separately.

## Color

[Choose colors for new UI](DESIGN.md#choose-a-color-for-new-ui) · [Extend the system](DESIGN.md#extend-the-color-system) · [Compare the scales](colors.svg)

Use `colors` in components. The [registry](scripts/color-roles.mjs) maps these roles to the [base palette](src/tokens/palette.stylex.ts). A component can define local aliases when it needs independent control.

```sh
pnpm color warningSubtle
pnpm color warningContent warningSubtle
```

The first command lists the states and permitted foregrounds. The second checks a foreground and background pair. Run `pnpm color` for the full registry in JSON.

Edit the [design rules](DESIGN.md#color) and registry together. Run `pnpm colors` to generate both StyleX groups and the chart. Run `pnpm test` to check aliases, state groups, contrast and component color use.

## Theme

The color tokens use CSS `light-dark()`, so each element uses the colors of its `color-scheme`. Import the [theme stylesheet](src/styles/theme.css) once.

```ts
import "@frontendista/design-system/theme.css";
```

- Without `data-theme`, the page follows the system theme.
- `data-theme="dark"` or `data-theme="light"` sets the theme of an element and its descendants.

Without the stylesheet, set `color-scheme: dark light` on the root element. An element without a `color-scheme` uses the light colors. Do not set `color-scheme` in other styles, because a rule with the same specificity can override `data-theme`.

`light-dark()` needs Chrome 123, Firefox 120 or Safari 17.5. Do not let a CSS compiler replace it with a polyfill, because the polyfill ignores `data-theme`. Set `browserslist` in the `package.json` of the app to browsers that support it. The StyleX plugin reads it. Give the same browsers to the CSS minifier of the bundler, for example Vite `build.cssTarget` with `browserslist-to-esbuild`, as [the design site](design/astro.config.ts) does.

### Saved theme

The [theme helper](src/lib/theme.ts) lets the user select a theme. It saves the theme in `localStorage` under the key `theme`. Without a saved theme, the page follows the system theme.

```ts
import {
	getThemePreference,
	setThemePreference,
	subscribeToThemePreference,
	themeScript,
} from "@frontendista/design-system/theme";
```

- Put `themeScript` in an inline `<script>` in `<head>`, after the `theme-color` tags. It runs before the first paint, so the saved theme shows without a flash. It also keeps the `theme-color` tags equal to the theme, and it shows a theme that the user selects in another tab.
- `setThemePreference("light")` or `setThemePreference("dark")` shows and saves a theme. `setThemePreference("system")` removes the saved theme.
- `getThemePreference()` returns `"system"`, `"light"` or `"dark"`. `subscribeToThemePreference(listener)` calls `listener` when the preference changes.

The script is the minified code of [`src/lib/restore-theme.ts`](src/lib/restore-theme.ts). After you change that file, run `pnpm theme-script`.

The script changes only the `media` of the `theme-color` tags, not their `content`, because React finds the tags by their `content` when it hydrates the page. Give the color of the other scheme a tag with `media="(prefers-color-scheme: light)"` (or `dark`), and put the default tag without `media` after it. The prerendered HTML does not know the saved theme, so it shows `"system"` in a theme control until the app runs.

## CSS reset

Import the [reset](src/styles/reset.css) once at the start of your app's global stylesheet.

```css
@import "@frontendista/design-system/reset.css";
```

With a bundler that supports CSS imports, you can instead load it from the app entry point.

```ts
import "@frontendista/design-system/reset.css";
```

The reset is optional and works without StyleX. It sets box sizing, spacing, text wrapping, media sizing and form typography. It keeps native focus outlines, link underlines and list markers. Unlayered styles override the reset. If you declare a layer order, put `reset` first.

## Styling

The styling solution is [StyleX](https://stylexjs.com). The design tokens from `DESIGN.md` are StyleX variables in [`src/tokens/tokens.stylex.ts`](src/tokens/tokens.stylex.ts).

```ts
import * as stylex from "@stylexjs/stylex";
import { colors } from "@frontendista/design-system/tokens.stylex";

const styles = stylex.create({
	page: { backgroundColor: colors.background, color: colors.contentPrimary },
	action: {
		backgroundColor: {
			default: colors.accent,
			":hover": colors.accentHover,
			":active": colors.accentActive,
		},
		color: colors.contentOnFill,
	},
});
```

The package exports TypeScript source and does not compile StyleX. The app that uses it must run the StyleX compiler on this package.
