# Spacing research for Takt

[Frontendista spacing](../DESIGN.md#spacing) uses small gaps within groups and larger gaps between groups.
The examples below show how to test that rule. [DESIGN.md](../DESIGN.md) records the decisions.

## How other systems separate groups

- **[Vercel Geist](https://vercel.com/geist/fieldset#multiple-fieldsets).** In the Multiple Fieldsets example, each subtitle has `0.5rem` of top padding. The gap between cards is `1.5rem`. At a 16 px root size, these values are 8 and 24 px.
- **[IBM Carbon](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview).** The scale starts at 2, 4, 8, 12 and 16 px. A parent stack can set the gap between components. Each component can then set its own padding.
- **[Atlassian](https://atlassian.design/foundations/spacing).** The base unit is 8 px. Smaller steps include 2, 4 and 6 px. Examples use 0 to 8 px for compact elements and 32 to 80 px for page layout.
- **[GOV.UK](https://design-system.service.gov.uk/styles/spacing/#responsive-spacing).** The first four steps stay at 0, 5, 10 and 15 px on all screens. On small screens, step 6 decreases from 30 to 20 px. Try reducing large outer gaps first when space is limited.

## What grouping studies found

[Kubovy, Holcombe and Wagemans](https://pubmed.ncbi.nlm.nih.gov/9520318/) studied patterns of dots.
People were more likely to see rows in the direction where dots were closer together.
The relative distances mattered across changes in scale.

[Niemelä and Saarinen](https://pubmed.ncbi.nlm.nih.gov/11324855/) found that people scanned files faster when the interface grouped identical icons.
Neither study identifies an ideal gap or a fixed ratio for form fields.

## Spacing in the design site

At [commit `af26236`](https://github.com/frontendista/design-system/tree/af262360ed5931238cabe2f501d8390bb867092f/design/src), 85 declarations in `design/src/**/*.ts` used 24 distinct values.
The count includes only `gap`, `rowGap`, `columnGap`, `padding*` and `margin*` with a single positive integer in a `px` string.
Across these properties, `6px` occurred nine times and `10px` eight times. The sample contained no `80px` or `96px` values.
These counts describe existing use. They cannot establish which sizes work best.

The [Takt label](../DESIGN.md#type-scale) has a 20 px line height at a 16 px root size.
For a single line, 6 px of padding above and below gives a height of 32 px before borders.
With 10 px on each side, the height is 40 px before borders.

## Checks for Frontendista

1. Put two fields in a column. Make the first error message wrap. Check that the message stays closer to its field than to the next label.
2. Compare several populated cards at wide and narrow widths. Check that each value stays with its label when the columns wrap.
3. Check each pointer target separately. [WCAG 2.2 criterion 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) requires at least 24 by 24 CSS px unless an exception applies. For the spacing exception, center a circle 24 CSS px in diameter on each undersized target’s bounding box. Check that it does not overlap another target or another such circle.
