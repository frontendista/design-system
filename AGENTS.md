# AGENTS.md

`DESIGN.md` is the source of all brand and design decisions.

- After each change, run `pnpm format`, then `pnpm check` (format, types, design site types, lint, color tests, knip). All must pass with no errors and no warnings.
- Do not suppress errors, weaken checks, or bypass `pnpm-workspace.yaml`. Do not change `oxlint.config.ts`, `oxfmt.config.ts`, or `knip.jsonc` to make a check pass. The shared rules are in `@frontendista/config`: do not turn off, weaken, or override them here. If a shared rule must change, tell the user.
- Remove the files, exports, and dependencies that your change made unused. Do not run `knip --fix`.
- Get approval before adding a dependency or changing Git tags.
- After you change `src/lib/restore-theme.ts`, run `pnpm theme-script`. Do not edit `src/lib/theme-script.ts`: the script generates it.

## Color decisions

- Read [Choose a color for new UI](DESIGN.md#choose-a-color-for-new-ui) and [Extend the color system](DESIGN.md#extend-the-color-system). Select intent, emphasis, part and state before choosing a token.
- Run `pnpm color <role>` to inspect a role and `pnpm color <foreground> <background>` to check a pair. Use semantic roles in components. Do not import the palette, hard-code colors or invent shades with mixing or opacity.
- Compose existing roles first. Justify a local alias in a nearby `*.colors.stylex.ts` file and reference `colors.<role>` directly. Document a new shared meaning and its consumers in `DESIGN.md`. Declare the mapping, states and pairs in `scripts/color-roles.mjs`.
- Get review before remapping or retiring an existing role. Get user approval before changing base colors, adding a color family or changing the color model.
- Run `pnpm colors` after registry or palette changes. The StyleX token files and chart are generated. Run `pnpm test` and `pnpm typecheck` for color changes. Review all affected states in both themes.

## Design site

The `design/` site follows `frontendista/astro-template`.

- Style with StyleX. Call `stylex.create`, `stylex.when.*` and `stylex.defaultMarker()` only in `.ts` files, because the StyleX plugin does not compile `.astro` files. In `.astro` files, use `stylex.attrs(styles.x)` and the `marker` of `src/styles/shared.styles.ts`.
- When StyleX merges styles, the last style replaces all states of a property. Repeat the default and the other states in the last style.
- Find elements in scripts by `id` or `data-*` attribute. StyleX generates the class names.
- The supported browsers are `browserslist` in `design/package.json` (StyleX reads it, and `astro.config.ts` gives it to Vite).
- Set the theme only with `data-theme` on `<html>` (`src/lib/theme.ts`). Do not set `color-scheme` in StyleX.
- Before you finish a change of behavior, run `pnpm design:test`.
