<div align="center">

# Brand identity

The source of all brand and design decisions.

</div>

## Contents

1. [Brand](#brand)
2. [Logo](#logo)
3. [Design aesthetic](#design-aesthetic)
4. [Color](#color)
5. [Typography](#typography)
6. [Spacing](#spacing)
7. [Shape](#shape)
8. [Imagery](#imagery)

<div align="center">

## Brand

### Name

_The name of the brand and its website._

**frontendista**, at **frontendista.cz**.

**Takt** is the design system for **frontendista**.

### Purpose

_What the brand does and why it exists, in one sentence._

The **internet identity** of software developer **Pavel Sušický**. All **applications and art** by Pavel Sušický use this brand.

### Audience

_Who the brand speaks to._

**No target audience.** The brand is for anyone who finds it. It expresses personal identity and does not try to appeal to a group.

### Personality

_Three adjectives that the brand is, and three that it is not._

The brand is **thoughtful**, **precise**, and **crafted**.

The brand is not **corporate**, **careless**, or **generic**.

### Voice and tone

_How the brand writes: word choice, formality, and capitalization._

**Warm and casual.** First person (**"I"**, not "we"). Relaxed words, **light humor** where it fits. **Sentence case** everywhere.

</div>

## Logo

### Primary logo

Use the **Gravity Well** symbol with the lowercase **frontendista** wordmark.
Use the [black logo](brand/logo-black.svg) on light surfaces and the
[white logo](brand/logo-white.svg) on dark surfaces. The gradient is an optional variant.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/logo-white.svg" />
  <img src="brand/logo-black.svg" alt="frontendista" width="384" />
</picture>

The wordmark uses IBM Plex Sans at weight 700 with letter spacing of -0.055 em.
The SVG files contain letter outlines. They work without an installed font.

Use the full logo at a width of 128 px or more. At smaller widths, use the symbol alone.
Leave clear space equal to the diameter of the sun around the full logo or symbol.
Measure from the edge of the SVG box. On the 120-unit tile, this distance is about 19 units.

### Logomark / symbol

The Gravity Well symbol includes a square tile with a corner radius of 14% of its width.
A band with round ends curls around a small sun inside the tile.
Use the [black symbol](brand/symbol-black.svg) on light surfaces and the
[white symbol](brand/symbol-white.svg) on dark surfaces.
The [gradient symbol](brand/symbol.svg) uses a black band and sun on a violet, magenta and warm gradient.
These colors belong to the artwork.
Use the [semantic color roles](#choose-a-color-for-new-ui) for interface elements.

Use the symbol at 24 px or larger. The [construction grid](brand/construction.svg)
shows the 31° rotation. Center the original 120-unit drawing at 80% scale on the
120 × 120 unit tile. Keep the sun separate from the band at every size.

### Favicon

Use the [black favicon](brand/favicon-black.svg) on light browser tabs and the
[white favicon](brand/favicon-white.svg) on dark browser tabs. Match the browser
color scheme even when the page uses a different theme. Check at 16 px, 32 px and 48 px.

### App icon

Use the [black tile](brand/app-icon-black.svg) or the [white tile](brand/app-icon-white.svg).
The tile includes its own spacing. The Apple touch icon uses the black tile.
Its background extends to the edges so the device can apply its corner mask.

### Logo variants

Use black and white by default. Keep the gradient versions available for uses that call for color.
The variant name gives the color of the tile and the wordmark. The band and sun use
the opposite color. The favicon includes the same tile as the full logo.

| Asset             | Black                             | White                                 | Gradient                                                                          |
| ----------------- | --------------------------------- | ------------------------------------- | --------------------------------------------------------------------------------- |
| Full logo         | [Black](brand/logo-black.svg)     | [White](brand/logo-white.svg)         | [Light surface](brand/logo-on-light.svg) · [Dark surface](brand/logo-on-dark.svg) |
| Symbol            | [Black](brand/symbol-black.svg)   | [White](brand/symbol-white.svg)       | [Gradient](brand/symbol.svg)                                                      |
| Favicon           | [Black](brand/favicon-black.svg)  | [White](brand/favicon-white.svg)      | [Gradient](brand/favicon.svg)                                                     |
| App icon          | [Black](brand/app-icon-black.svg) | [White](brand/app-icon-white.svg)     | [Gradient](brand/app-icon.svg)                                                    |
| Construction grid | [Black](brand/construction.svg)   | [White](brand/construction-white.svg) | [Gradient](brand/construction-color.svg)                                          |

## Design aesthetic

### Primary aesthetic

**Playful minimalism.** Frontendista looks calm and precise.
Its character comes through in the tactile, almost physical feel of everyday interactions.

### Borrowed traits

Borrow two traits from neubrutalism.

1. **Selective tactile feedback.** Use a physical response when it helps users understand an action. A [raised button](#shadows) can sink on press. A switch can snap into place. Keep items that users scan and compare flat, even when they are interactive.
2. **Bold accents.** Use [Frontendista colors](#color) to identify the main action and communicate status. Give [illustrations](#illustration-style) more room for play in empty states.

### Visual hierarchy

Start with what the user needs to find or compare. Give that information the most emphasis through type size and weight.
Keep supporting details close to it. Put the same information in the same position in each row or card.
Use spacing to separate groups. Keep repeated surfaces flat and neutral so their edges do not compete with the content.

Check a populated screen in both themes. Can you find the key information first, compare adjacent items and identify the main action?
If borders, shadows or icons attract attention first, reduce their emphasis. Keep control boundaries and keyboard focus visible.

### Design references

These examples show what inspired the rules above. Changes to either product do not change Frontendista's design decisions.

- **Vercel project overview.** Each card put the project name above the domain and the latest commit above the repository and date. The repeated order made it easy to scan several projects.
- **PostHog web analytics.** Large values stood out on flat cards. A shallow bottom edge made the toolbar buttons look pressable without drawing attention away from the values.

## Color

**Black** (`#000000`) is the primary color. **Neon magenta** (`#ff24e5`) identifies the main action.
Use vivid green, amber, red and blue for status. Keep page and card surfaces neutral so users can find actions and status changes quickly.
Give each status a label or icon. Underline links in body text.

[View the full color chart](colors.svg). The swatches follow the display gamut. The hex labels identify the sRGB fallbacks.

![Six scales in dark and light modes. The columns show surfaces, borders, fills and text.](colors.svg)

### Choose a color for new UI

Start with the message and the surface behind it. Use the existing roles for a new component whenever they describe its purpose.

1. **Choose the intent.** Use neutral roles for ordinary controls and text. Use `accent` for the main action or a link. Use `success` for a completed operation, `warning` for a condition that needs attention, `danger` for an error or destructive action, and `info` for a factual notice.
2. **Choose the emphasis.** For an inline message, use the matching content role on a neutral surface. For a notice or badge, use a subtle surface and matching content. For a prominent action, use a solid fill and `contentOnFill`. Reserve `primary` for fixed brand black.
3. **Choose each part.** Use strong content for a title and regular content for details or icons. Use a border if the edge identifies a control. Use `divider` only for decoration. Include text or a recognizable icon to communicate status without color.
4. **Choose the states.** For interactive surfaces, fills and borders, use the default, `Hover` and `Active` roles in the same group. `Active` means pressed. Give persistent selection a visible cue such as a check mark. Keep keyboard focus visible with `focusRing` on a neutral gap. Static messages use the default state.
5. **Check the pair.** Run `pnpm color <foreground> <background>` for each state. Check a border against both adjacent surfaces when the boundary matters. If a pair is missing, choose a listed pair or document and test the new use before adding it. Check the rendered UI in both themes.

Start with the row for the intent. Use the first three roles together on a subtle surface. For a solid fill, use `contentOnFill` for text and icons.

| Intent                      | Subtle surface  | Regular content    | Strong content         | Border          | Solid fill |
| --------------------------- | --------------- | ------------------ | ---------------------- | --------------- | ---------- |
| Ordinary                    | `surface`       | `contentSecondary` | `contentPrimary`       | `border`        | `neutral`  |
| Main action                 | `accentSubtle`  | `accentContent`    | `accentContentStrong`  | `accentBorder`  | `accent`   |
| Success                     | `successSubtle` | `successContent`   | `successContentStrong` | `successBorder` | `success`  |
| Warning                     | `warningSubtle` | `warningContent`   | `warningContentStrong` | `warningBorder` | `warning`  |
| Error or destructive action | `dangerSubtle`  | `dangerContent`    | `dangerContentStrong`  | `dangerBorder`  | `danger`   |
| Information                 | `infoSubtle`    | `infoContent`      | `infoContentStrong`    | `infoBorder`    | `info`     |

#### Examples

| UI             | Background      | Foreground       | Other parts                                                |
| -------------- | --------------- | ---------------- | ---------------------------------------------------------- |
| Search input   | `surface`       | `contentPrimary` | `border`, `contentTertiary` for hints, `focusRing`         |
| Inline error   | `surface`       | `dangerContent`  | Error icon and message                                     |
| Warning notice | `warningSubtle` | `warningContent` | `warningContentStrong` for title, `warningBorder` for edge |
| Save button    | `accent`        | `contentOnFill`  | `accentHover`, `accentActive`, `focusRing`                 |
| Delete button  | `danger`        | `contentOnFill`  | `dangerHover`, `dangerActive`, `focusRing`                 |

### Look up a role

The [color registry](scripts/color-roles.mjs) supplies the semantic mappings and the permitted pairs.
Use the name after `colors.`. The command returns JSON. It exits with an error for an unknown role or an unlisted pair.

| Command                                   | Result                                                |
| ----------------------------------------- | ----------------------------------------------------- |
| `pnpm color`                              | All roles and their usage rules                       |
| `pnpm color warningSubtle`                | Base token, purpose, states and permitted foregrounds |
| `pnpm color warningContent`               | Permitted backgrounds and minimum contrast            |
| `pnpm color warningContent warningSubtle` | Approved text pair with a minimum ratio of 4.5:1      |
| `pnpm color contentOnFill warningSubtle`  | Rejected. Use `warningContent` on this background.    |

The lookup checks the design decision. Run `pnpm test` to measure the colors.
An unlisted pair can have sufficient contrast and still communicate the wrong intent.

### Extend the color system

| Situation                                                | Decision                                                                  | Review                                                                |
| -------------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| The new UI has an existing purpose                       | Compose the existing semantic roles.                                      | Implement directly.                                                   |
| One component needs a name that can change independently | Add a local component alias. Keep the reason beside the alias.            | Implement with a reason.                                              |
| Several components need the same new meaning             | Add a shared semantic role with a distinct purpose.                       | Document the uses and validate the pairs.                             |
| An existing role needs a different base or a replacement | Identify affected consumers, compare both themes and propose a migration. | Get review before changing the mapping.                               |
| No base color meets the measured need                    | Record the failed pairs and the required contrast or state difference.    | Get approval before changing primitives, families or the color model. |

**Local aliases.** A code editor can need a separate name for comments. If the editor needs independent control of that color, put a direct reference in a nearby `editor.colors.stylex.ts` file. Import the shared `colors` group. Keep component aliases one level deep.

```ts
import * as stylex from "@stylexjs/stylex";
import { colors } from "@frontendista/design-system/tokens.stylex";

// Editor comments can change independently of ordinary hints.
export const editorColors = stylex.defineVars({
	comment: colors.contentTertiary,
});
```

**Shared roles.** If a tab, list row and navigation item need the same persistent selection treatment, first try the accent surface and a visible selection indicator. Add a shared selection role only if it must evolve independently. Record the consumers and explain why an existing role cannot express that meaning.

1. Update this guide and [the registry](scripts/color-roles.mjs). Record the purpose, kind, base reference and use restrictions. For interactive groups, use `states()` to define all three states. Add the expected role and base step to [the mapping test](scripts/colors.test.mjs).
2. List permitted backgrounds in `on` and the minimum ratio in `minimumContrast` for each foreground. A new surface needs a matching content role. The registry derives the reverse list of pairs. Use a dark and light base mapping only when a single adaptive base cannot express the role.
3. Run `pnpm colors` to regenerate the StyleX files and chart. Check the generated diff. Run `pnpm test`, `pnpm typecheck`, `pnpm format`, `pnpm lint` and `pnpm knip`.
4. To retire a public role, document its replacement, keep the old mapping during migration and check consumers before removal. Treat removal as a breaking change.

Components must use semantic colors or local aliases. Keep raw color values in the palette. Do not mix colors or apply arbitrary opacity to invent a state.
The source checks cover this repository's `src/`. They flag direct palette imports, common color literals and fractional opacity. They check local color groups and direct `color` and `backgroundColor` references in the same object. Check dynamic styles, imagery, compositing and downstream applications in their own context.

### Token hierarchy

The [base palette](src/tokens/palette.stylex.ts) holds the color values.
The [semantic tokens](src/tokens/tokens.stylex.ts) refer to those variables by name.
Components use these semantic tokens directly or through an optional local alias. A change to a base variable updates each role that refers to it.

| Component use     | Semantic token         | Base token                        | Dark sRGB | Light sRGB |
| ----------------- | ---------------------- | --------------------------------- | --------- | ---------- |
| Brand             | `colors.primary`       | `palette.black`                   | `#000000` | `#000000`  |
| Page              | `colors.background`    | `palette.black` / `palette.paper` | `#000000` | `#faf8fa`  |
| Input outline     | `colors.border`        | `palette.ink400`                  | `#757074` | `#837e82`  |
| Main action       | `colors.accent`        | `palette.magenta700`              | `#ff24e5` | `#ff24e5`  |
| Main action label | `colors.contentOnFill` | `palette.black`                   | `#000000` | `#000000`  |
| Link              | `colors.accentContent` | `palette.magenta900`              | `#fb53e3` | `#a60095`  |
| Error message     | `colors.dangerContent` | `palette.red900`                  | `#e68076` | `#9a3c36`  |

Dark is the default. The page, surfaces, borders and text follow the system theme. `data-theme` selects the theme of an element and its descendants.
Solid fills keep their color in both modes. Keep focus rings outside the control with a gap that shows the surrounding surface.

### Scale inputs

Each row starts with an OKLCH color at step 700. The table shows the rounded inputs and sRGB fallbacks.
The hue and strength of each base color are design choices. Black and paper sit outside these scales.

| Scale   | Role    | sRGB at 700 | Lightness L | Chroma C |   Hue h |
| ------- | ------- | ----------- | ----------: | -------: | ------: |
| ink     | neutral | `#998e97`   |      0.6591 |   0.0184 | 331.74° |
| magenta | accent  | `#ff24e5`   |      0.6953 |   0.2955 | 334.25° |
| green   | success | `#6ac48c`   |      0.7492 |   0.1195 | 154.91° |
| amber   | warning | `#e8be62`   |      0.8204 |   0.1205 |  85.01° |
| red     | danger  | `#ff857a`   |      0.7506 |   0.1502 |  26.57° |
| blue    | info    | `#78b6e1`   |      0.7504 |   0.0892 | 239.79° |

Ink has a small tint close to the magenta hue. The highest status chroma in the source colors is about half the accent chroma.
Amber has higher lightness so it reads as yellow. These choices keep the main action distinct.

### Step rules

The step number indicates a use. The groups follow [Geist](https://vercel.com/geist/colors) and
[Radix](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale).
We add a pressed fill at 850. The numerical rules below are specific to Frontendista.

| Step | Purpose               | Ink role           | Example color role     | Chroma as a fraction of C at 700 |
| ---- | --------------------- | ------------------ | ---------------------- | -------------------------------: |
| 100  | Subtle surface        | `surface`          | `successSubtle`        |                             0.18 |
| 200  | Hover surface         | `surfaceHover`     | `successSubtleHover`   |                             0.30 |
| 300  | Pressed surface       | `surfaceActive`    | `successSubtleActive`  |                             0.42 |
| 400  | Control border        | `border`           | `successBorder`        |                             0.50 |
| 500  | Hover border          | `borderHover`      | `successBorderHover`   |                             0.65 |
| 600  | Pressed border        | `borderActive`     | `successBorderActive`  |                             0.80 |
| 700  | Solid fill            | `neutral`          | `success`              |                             1.00 |
| 800  | Hover fill            | `neutralHover`     | `successHover`         |                             1.00 |
| 850  | Pressed fill          | `neutralActive`    | `successActive`        |                             1.00 |
| 900  | Text and icons        | `contentSecondary` | `successContent`       |                             0.85 |
| 1000 | Strong text and icons | `contentPrimary`   | `successContentStrong` |                             0.45 |

The same suffixes apply to `accent`, `warning`, `danger` and `info`.
Ink adds `ink350` for decorative dividers and `ink650` for tertiary text.
Use a control border when the edge must identify the control.

### How the generator derives each color

The [generator](scripts/palette.mjs) uses OKLCH, the cylindrical form of [Oklab](https://bottosson.github.io/posts/oklab/).
It uses [CSS Color 4 conversion math](https://www.w3.org/TR/css-color-4/#color-conversion-code).
OKLCH lightness controls the appearance of a surface. Relative luminance Y controls its measured contrast.

**1. Set the surface lightness.** For steps 100, 200 and 300, use `L = start + i × interval`, where `i = 0, 1, 2`.

| Scale         | Dark start | Dark interval | Light start | Light interval |
| ------------- | ---------: | ------------: | ----------: | -------------: |
| Ink           |      0.160 |        +0.050 |       1.000 |         −0.037 |
| All five hues |      0.205 |        +0.045 |       0.974 |         −0.030 |

These intervals keep surfaces close to the page. A larger interval in dark mode separates the three states near black.
For solid fills, add 0.055 to the base L for hover and subtract 0.040 for press.

**2. Fit the color to the display.** Calculate the requested chroma as
`C = C700 × step fraction × gamut multiplier`. Keep the hue of the source color.
If a linear RGB channel falls outside [0, 1], reduce chroma by binary search at fixed lightness and hue.
Fit each gamut independently. The 8-bit sRGB value is the fallback.

On a [P3 display](https://www.w3.org/TR/css-color-4/#predefined-display-p3) with CSS `oklch()` support,
all 11 steps of magenta, green, amber, red and blue use OKLCH values fitted to P3.
Black, paper and ink keep the same values. The P3 multipliers are design choices.
They give solid fills more emphasis than large surfaces. The gamut limits the actual increase.

| Steps                | sRGB multiplier | P3 multiplier |
| -------------------- | --------------: | ------------: |
| 100–600 and 900–1000 |            1.00 |          1.20 |
| 700, 800 and 850     |            1.00 |          1.35 |

For example, light `magenta300` fits at C = 0.0659 in the sRGB fallback and C = 0.0889 in P3.
The solid `magenta700` fits at C = 0.2955 and C = 0.3421 respectively.
A P3 variant can have higher chroma and still fall inside sRGB.

**3. Solve for border and text lightness.** Use the emitted step 300 of the same family and gamut as the reference surface.
It gives the lowest text contrast of the three subtle states.
The [WCAG contrast formula](https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio) is
`R = (Ylighter + 0.05) / (Ydarker + 0.05)`. For [linear sRGB](https://www.w3.org/TR/WCAG22/#dfn-relative-luminance),
`Y = 0.2126Rlinear + 0.7152Glinear + 0.0722Blinear`.

| Target contrast against 300 |  350 | 400 | 500 | 600 | 650 | 900 | 1000 |
| --------------------------- | ---: | --: | --: | --: | --: | --: | ---: |
| Ink                         | 1.35 | 3.2 | 3.8 | 4.5 | 5.2 |   7 |   14 |
| Other scales                |    — | 3.2 | 3.8 | 4.5 |   — | 5.2 |    9 |

For light text on a dark surface, solve `Ytarget = R × (Ysurface + 0.05) − 0.05`.
For dark text on a light surface, solve `Ytarget = (Ysurface + 0.05) / R − 0.05`.
Use 24 binary search iterations on L. Fit chroma again at each iteration.
The targets allow room for rounding. The tests check the final values against the minima below.

**Worked sRGB example.** In dark mode, `magenta300` is `#4e0545`. Its Y is 0.021579.
For `magenta900`, the target Y is `5.2 × (0.021579 + 0.05) − 0.05 = 0.322211`.
The nearest result from the search after 8-bit conversion is `#fb53e3`. Its Y is 0.322418.
The measured ratio is 5.203:1. This is the color that `colors.accentContent` uses.

### Validation

Run `pnpm colors` to regenerate the [palette](src/tokens/palette.stylex.ts), [semantic roles](src/tokens/tokens.stylex.ts) and [chart](colors.svg).
Run `pnpm test` to check the generated values, all aliases and both modes.

| Pair                                                       | Minimum |
| ---------------------------------------------------------- | ------: |
| 900 or ink650 on the page and neutral surfaces             |   4.5:1 |
| 900 on matching 100–300                                    |   4.5:1 |
| 1000 on the page, neutral surfaces and matching 100–300    |     7:1 |
| Black labels on all solid fills, including hover and press |   4.5:1 |
| 400–600 on the page, neutral surfaces and matching 100–300 |     3:1 |
| Focus ring on the page and neutral surfaces                |     3:1 |

The text and control minima follow [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
and [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
Strong text has a higher internal target. For P3, use linear Display P3 channels and
`Y = 0.22897456R + 0.69173852G + 0.07928691B`. Recalculate the lightness for borders and text in each gamut.
Tests check that all chromatic variants gain chroma, stay inside P3 and keep the family hue.
The maximum allowed difference in lightness between gamuts is 0.002 for solid fills and 0.005 for the other steps.
Check transparency, gradients, images and other combinations in the final component.

**State separation.** Measure `ΔEOK = √(ΔL² + Δa² + Δb²)` on the final colors.
Require at least 0.025 for 100→200, 200→300, 400→500, 500→600, 700→800 and 700→850.
[CSS Color 4](https://www.w3.org/TR/css-color-4/#binsearch) uses 0.02 as a reference for a just noticeable difference in gamut mapping.
Our 0.025 limit is a design check. Visibility still depends on area, surroundings and the viewer.
Use a persistent cue such as a check mark for selection.

## Typography

[IBM Plex](https://www.ibm.com/plex/) is the Frontendista type family.

### Heading font

Use **IBM Plex Sans** for page titles, section headings and card titles.
Use size and weight to show the hierarchy within the same family.

### Body font

Use **IBM Plex Sans** for body text, labels, navigation and controls.
Keep metrics in Sans. Use tabular figures when users compare columns of numbers or values change in place.

### Mono font

Use **IBM Plex Mono** for code, commands, technical identifiers and keyboard shortcuts.

### Font files

Import `@frontendista/design-system/fonts.css` to load the two upright variable fonts.
Set the font family in the application styles. Keep a generic fallback for missing glyphs.

The [WOFF2 files](src/fonts/) come from IBM's [Plex Sans Variable 0.2.0](https://github.com/IBM/plex/releases/tag/%40ibm/plex-sans-variable%400.2.0)
and [Plex Mono Variable 1.0.0](https://github.com/IBM/plex/releases/tag/%40ibm/plex-mono-variable%401.0.0) releases.
The [TrueType collection](src/fonts/ttf/) uses variable files for Sans, Serif and Mono.
The width axis of Sans includes Sans Condensed. The script variants and Math use static files.
The stylesheet loads only the WOFF2 files.
All fonts use the [SIL Open Font License 1.1](src/fonts/OFL.txt).

### Type scale

Choose a role for the text. Choose the HTML heading level from the document structure.
Use the same role for the same purpose across pages.

| Role      | Size / line height (px) | Weight | Letter spacing | Use                                      |
| --------- | ----------------------: | -----: | -------------: | ---------------------------------------- |
| `display` |                 48 / 56 |    600 |        -0.02em | Short opening title                      |
| `title`   |                 36 / 44 |    600 |       -0.015em | Page title                               |
| `section` |                 24 / 32 |    600 |         normal | Section heading                          |
| `heading` |                 20 / 28 |    600 |         normal | Card or subsection heading               |
| `lead`    |                 18 / 28 |    400 |         normal | Short introduction                       |
| `body`    |                 16 / 24 |    400 |         normal | Paragraphs, instructions and text inputs |
| `label`   |                 14 / 20 |    500 |         normal | Field names and controls                 |
| `caption` |                 14 / 20 |    400 |         normal | Metadata and supporting text             |
| `code`    |                 14 / 20 |    400 |         normal | Code, commands and identifiers in Mono   |

The table assumes a 16 px root size. Keep the browser default.
The [StyleX styles](src/tokens/typography.stylex.ts) use rem units and unitless line heights.
Import the fonts once. Apply a complete style to each element.

```tsx
import "@frontendista/design-system/fonts.css";
import { typography } from "@frontendista/design-system/typography.stylex";
import * as stylex from "@stylexjs/stylex";

<h2 {...stylex.props(typography.section)}>Team members</h2>;
```

### Font weights

Use regular (400) for reading, medium (500) for controls and semibold (600) for headings.
A label and a caption can share a baseline. The heavier label helps users find the control.
Use `<strong>` for important words. Keep the surrounding text size.

### Line heights

Start with `body` for reading. Limit long passages to about `60ch` and align them to the start of the line.
Allow labels and headings to wrap. Let containers grow when users increase text size or spacing.
Use tighter letter spacing only for the two largest titles.

### Basis for the scale

Carbon uses IBM Plex at 16/24 for prose and 14/20 for code. Geist groups the properties of each text role.
Takt uses these conventions and keeps default line heights on a four-pixel grid.
The heading steps and tracking are design choices. The [reading studies and system comparison](research/typography.md)
explain the evidence and its limits.

## Spacing

### Base unit

Use a **4 px grid** for gaps and padding. One step is `0.25rem`. It scales with the root font size.
All [type roles](#type-scale) have line heights on this grid.
Use `0` for touching edges. Choose borders, corner radii and control sizes separately.

### Spacing scale

The number in each [token](src/tokens/spacing.stylex.ts) gives its size in CSS pixels at a 16 px root.
Start with the relationship between the items.

| Token         |  rem | Example                                             |
| ------------- | ---: | --------------------------------------------------- |
| `spacing.s4`  | 0.25 | A name and its caption                              |
| `spacing.s8`  |  0.5 | A label and its field, or an icon and its text      |
| `spacing.s12` | 0.75 | Horizontal padding in a field                       |
| `spacing.s16` |    1 | Gap between fields or padding in a small card       |
| `spacing.s20` | 1.25 | Padding in a panel                                  |
| `spacing.s24` |  1.5 | Gap between field groups or padding in a large card |
| `spacing.s32` |    2 | Gap between subsections                             |
| `spacing.s40` |  2.5 | Gap before a reference table                        |
| `spacing.s48` |    3 | Gap between page sections                           |
| `spacing.s64` |    4 | Gap between major sections on a wide page           |

Two extra values are for **control padding only**.
With a 20 px label line, use `spacing.s6` (0.375rem) above and below for a compact control or `spacing.s10` (0.625rem) for a standard control.
This gives 32 or 40 px before borders. Let the control grow when the text wraps.

### Density

Keep the gap within a group smaller than the gap between groups.
For example, keep a label 8 px above its input. Leave 16 px between fields and 24 px before the next group.
Let the parent set the gap. Give each component its own padding so adjacent margins do not add extra space.

```ts
import { spacing } from "@frontendista/design-system/spacing.stylex";
import * as stylex from "@stylexjs/stylex";

const styles = stylex.create({
	field: { display: "grid", gap: spacing.s8 },
	fields: { display: "grid", gap: spacing.s16 },
	form: { display: "grid", gap: spacing.s24 },
});
```

On narrow screens, reduce outer padding first. Try 16 px instead of 24 px.
Keep repeated fields aligned. Let actions wrap before you reduce their touch areas.
Check the layout at 320 CSS px and with text enlarged to 200%.

### Basis for the scale

[Research on grouping and spacing](research/spacing.md) supports using relative distance to show relationships.
Carbon and Atlassian use small steps for details and larger steps for layout. Geist shows this pattern in its fieldsets.
The grid and the two control sizes are Takt design choices.

## Shape

### Corner radius

Use small, consistent corner radii for buttons, fields and cards.

### Borders

Use thin borders where users need to see the edge of a control. Follow the [color rules](#choose-a-color-for-new-ui) for contrast.
Separate groups with spacing or a subtle divider. Avoid heavy outlines around repeated cards and rows.

### Shadows

Give raised buttons a shallow, solid shadow directly below the button. On press, move the button face down and reduce the shadow.
Keep the hit area and nearby content still. Give immediate feedback and respect reduced motion preferences.
Keep cards in a grid, table rows and navigation items flat and still on hover and press.
For interactive items, use subtle surface changes for these states and a visible focus ring for keyboard navigation.

### Effects

Keep backgrounds plain behind text, controls and data. Reserve decorative textures for illustrations.

## Imagery

### Illustration style

Use a playful illustration when it helps explain an empty state. Keep the next action easy to find.
Once the view contains data, give that space to the content.

### Photography style

_The subject, color treatment, and crop of photos._

TODO: Missing
