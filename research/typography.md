# Typography research for Takt

[Frontendista typography](../DESIGN.md#typography) uses IBM Plex Sans for the interface and IBM Plex Mono for technical text.
The examples below are candidates for testing. [DESIGN.md](../DESIGN.md) records the decisions.

## How other systems separate text roles

[Geist](https://vercel.com/geist/typography) groups size, weight, line height and letter spacing into one style.
Its default button, common menu label and common paragraph all use 14 px.
Paragraphs have more space between lines than labels. A size alone cannot tell a designer which style to use.

[IBM Carbon](https://carbondesignsystem.com/elements/typography/type-sets/) uses the same Sans family as Frontendista.
These four styles show how to change one property at a time.

| Carbon style      | Size in CSS px | Line height in CSS px | Weight | Use                                |
| ----------------- | -------------: | --------------------: | -----: | ---------------------------------- |
| `body-compact-01` |             14 |                    18 |    400 | Short text in a component          |
| `body-01`         |             14 |                    20 |    400 | Longer text in the same component  |
| `heading-01`      |             14 |                    20 |    600 | Component heading                  |
| `body-02`         |             16 |                    24 |    400 | Longer passages in a larger layout |

For a card, first try a heavier title at the same size as the details.
For a guide, start with the larger body style. Check the result with several paragraphs.

## What reading studies found

- **Size.** [Rello, Pielot and Marcos](https://superarladislexia.org/pdf/2016-Luz%20Rello-Big-chi.pdf) tracked the eyes of 104 people who read Wikipedia articles in Arial. Average fixation time fell as type size increased. Test larger text for sustained reading. The study cannot identify the best size for a Plex menu.
- **Weight.** [A study of stroke width in Courier](https://pmc.ncbi.nlm.nih.gov/articles/PMC3642228/) found no reading speed benefit from thicker strokes. Use weight to help users find a heading. Test how quickly they locate a value separately from how quickly they read a paragraph.
- **Line length.** [Dyson and Kipping](https://journals.uc.edu/index.php/vl/article/view/5671) found that readers rated 55 characters per line easiest. They read 100 characters per line faster than 25, with similar comprehension. Compare comfort and speed when you select a column width.

## Checks for Frontendista

Test a guide, a row of changing values and a form with a long Czech error message in both themes.
Check accents in `Příliš žluťoučký kůň` on adjacent lines. Check that digits stay aligned when `111` changes to `888`.
Repeat with the fallback fonts.

Run these WCAG 2.2 level AA checks separately. Keep all information and controls available in each test.

1. [Resize text](https://www.w3.org/TR/WCAG22/#resize-text) up to 200%.
2. [Check reflow](https://www.w3.org/TR/WCAG22/#reflow) at a width of 320 CSS px. A vertical page must require only vertical scrolling. Parts that need two dimensions for meaning or use are exempt.
3. [Override text spacing](https://www.w3.org/TR/WCAG22/#text-spacing) with all four settings together. Use a line height of `1.5`, space after paragraphs of `2em`, letter spacing of `0.12em` and word spacing of `0.16em`. WCAG requires support for these overrides. Designers can choose other defaults.
