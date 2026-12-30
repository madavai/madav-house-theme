Madav is one design, the Madav House theme: eight rules, one file of values, one closed set of objects. Every Madav screen is composed from the objects; a screen never sets a colour, a font, a size, a corner, a shadow or motion of its own. Build with the objects in the bundle and name tokens; never write a value.

This system mirrors the code. For now it is ahead of Madav's own screens by seventeen looks, on the owner's word of 27, 28 and 30 December 2026: lighter menus and windows in the dark face, the card under the pointer, the table, the chart style, the pulse and counting figure; more chart forms, the full-width page, a card with a preview, filters in words, the gallery window, the press that fills the screen with a large window, the phone's sheet; the icon picker, the insert bar and the properties panel; the data sheet and the slide canvas, as looks only: they draw what they are given, and typing, copying, moving and saving are a product's own. They stand in the madavai repository on the branch `claude/house-theme-from-studio` and reach Madav when it is merged; until then a publishing from its main would take them out again. The values are written in one place, `packages/ui/src/design/tokens.json` in the madavai repository, and the design changes only there, on the owner's word. A value edited here does not change the code, and the component previews keep the code's own values.

## Content fundamentals

- The thing is a **session**, never "chat" or "conversation". "Side chat" keeps its name. The message area is **the Transcript**; sessions side by side are **Split view**; every session kept is **All Sessions**. These names keep their capitals.
- Sentence case everywhere: titles, headings, buttons, menu rows.
- A page's title is a short phrase ending in a full stop, its last word in the accent italic: "Your agents."
- A control says exactly what happens: "Delete this session", "Continue with Apple", "Clear filters".
- One line under a name, plain and whole: "A section heading names; this line reads."
- No emoji. No italics but a title's last word, Home's changing word and a writer's own emphasis inside rendered writing.
- No vendor names in the product's identity. "Runs Claude Code" is stated plainly, never as branding.
- A number that stands alone with its unit takes the title font (`Num`): "1.05M", "$10", "72%". A number inside a sentence does not.
- Text never escapes its box: it wraps, or it is cut short with the whole under the pointer.

## Visual foundations

### Two faces

Dark is the default; light is `data-theme="light"` on the page's root. A face is a second value of a token: no object and no page knows which face it is on. Design every screen in both.

### Colour

- The window is `canvas`. Every box (cards, fields, menus, the sidebar) is `panel` with one `line` hairline. A box inside a box steps forward on `raise` in the dark face.
- Three inks: `text` for what you read, `text-2` for the line under a name, `text-3` for hints and times.
- One accent, `accent`: the main button, the chosen thing, focus, links, the last word of a title. Words on it are `on-accent`. Under the pointer and while pressed a thing takes `accent-tint`; the main button pressed goes to `accent-down`.
- Four meanings and nothing else: `ok` (done, connected), `warn` (needs a look), `bad` (failed, off, delete), `merged`. They only say a meaning, and always with a word or a glyph beside them. `ok-tint` and `bad-tint` lie under an added and a removed line.
- A meter's parts after the accent are `part-2` to `part-5`, then the faint ink; they only tell parts apart.
- A file's kind: `file-pdf`, `file-word`, `file-sheet`, `file-slides` filled with the glyph on `plate`; `file-page` and `file-picture` quieter.
- Code in rendered writing: `code-kw`, `code-str`, `code-num`, `code-fn`.
- Contrast, as the code has it: white `on-accent` on `accent` is 2.5:1, and `accent` as words on the light face is 2.4:1, both under 4.5:1. Keep accent words large or beside a second cue, and do not put small reading text on the accent.

### Type

- Two fonts. The title font, `font-title` (Madav Display), names and heads: page titles, section headings, page tabs, row and card names, dialog titles, the sidebar, a number that stands alone. The reading font, `font-reading` (Source Serif 4; `--font` in the code), reads and presses: descriptions, answers, buttons, fields, chips, menus, table cells. `font-code` is for code and file paths alone.
- Four sizes: `size-title`, `size-heading`, `size-text`, `size-small`; a phone page's title is `size-title-small`.
- Three weights: titles, names and buttons `weight-medium`; section headings `weight-semibold`; reading text `weight-regular`.
- Reading text stands on `line-height`; titles and headings on `line-tight`.

### Shape and space

- One knob: every size is a number of units, and a unit is a quarter of `scale` (`unit`). Sizes here are written in pixels at the default scale.
- Two corners: `radius` for every box and button, `radius-small` for small things inside them (chips, menu rows, ticks). Circles only for faces, the M, status dots, Send and the round arrows. The switch is the one pill.
- One control height, `control`, for every button, field, dropdown and tab; one shorter height, `list-row`, for every list row and menu row. On the phone both meet at `touch`.
- Gaps come from `space-half` to `space-6`. A page never chooses its own: `page-padding` around a page, `section-gap` between sections, `block-gap` under a heading, `grid-gap` between cards, `control-gap` between controls, `card-padding` inside a card.

### Layout

- One page: `Page` (title, one line under it, the main button last at the right), then `Section`s. One centred column at `column`, or `column-wide`; written answers keep `measure`.
- One section: a heading, one line under it, its controls at the right, then a grid of cards, rows, a table, or the empty card.
- The frame: the floating sidebar `sidebar` wide, the top bar `topbar` tall with its tabs, the Session panel `session-panel` wide at the right.

### Borders, shadows and states

- Boxes rest a little forward: `panel`, one `line` hairline, one corner, `shadow-rest`. Only floating things (menus, dialogs, toasts, tips) cast `shadow`; a dialog dims the page with `scrim`.
- Under the pointer a thing takes `accent-tint`. Nothing lifts, glows or moves.
- The chosen thing takes the accent edge; the page you are on takes accent words, the tint and a bar at its left.
- A disabled press fades to `faded` and takes no tint.
- Focus is a 2px `accent` outline, 2px off the thing.

### Motion

One ease (`ease`) and two speeds (`fast` for a tint or an edge, `normal` for a fold, a switch, a dialog). Only work in progress moves on its own (a spinner, a breathing dot) and leaves when it ends. Reduced motion stops it all.

## Iconography

- Glyphs are lucide's line icons at `icon` (a large one at `icon-large`), in the ink of their line; a meaning's colour only when they say that meaning. The bundle carries the ones the reference uses at `Madav.icons`.
- The brand has two marks, both under Assets › Logos: the M (`m.png`) and the MADAV word (`wordmark.png`). Use the files; never redraw, recolour or stretch them.
- A file's kind is Madav's own mark (`FileMark`), never a maker's logo.
- An agent's face is one of the owner's own pictures in a round frame (`Avatar`), the Madav Robot where nobody chose one. They live inside the bundle.
- A channel's mark and Apple's logo are their makers' own files, unchanged, under `brand/`; they are not Madav's marks.
- No emoji as icons.

## The objects

A screen is composed only from the objects, grouped as the reference groups them: Buttons, Chips, Fields, ModelList, ThemeColoursAndWords, Marks, Faces, TestPieces, Words, CardsRowsTables, Dashboard, DashboardPage, DataSheet, EditorScreen, GalleryWindow, IconPicker, InsertBar, PropertiesPanel, SlideCanvas, Progress, Transcript, AgentMessages, Frame, SessionPanel, WaitingCard, and Phone. Each card under Components shows the reference's own examples; `components/index.d.ts` lists every object's props. A part with no object is not drawn: say what is missing.

To use them in a page, load `components/bundle.css`, then `components/bundle.js`. The bundle sets `window.Madav` and carries its own React:

```html
<div id="root"></div>
<script>
  const { React, mount, Page, Section, Rows, Item, Button, Ic, icons } = Madav;
  const h = React.createElement;
  mount(
    h(Page, { title: 'Your agents.', sub: 'One line that says what the page is for.', tail: h(Button, { kind: 'primary' }, 'New agent') },
      h(Section, { title: 'Project', sub: 'A section heading names; this line reads.' },
        h(Rows, null, h(Item, { icon: h(Ic, { of: icons.Bot }), name: 'code-reviewer', sub: "A row's name names; its line reads." })))),
    document.getElementById('root'));
</script>
```

Where the bundle cannot run (a slide, a document, a picture), draw with the tokens and these rules, and keep to the shapes the cards show.

## The phone

The phone pages are the same objects under `data-phone` on the page's root: the margin a small step (`space-4`), every press and row at `touch`, a boxed press round on the accent edge, a list of things as compact rows, the one main button floating at the foot's right.

## Not carried as tokens

Eight values of the code have no token here because they are not single colours or sizes: `hues` (the colour picker's hue bar), `glow` (the sign-in page's glow), `chart-shade` (the shading across a chart's bars), `channel-linkedin`, `apple-logo` and `apple-logo-off` (their makers' files), `apple-blend` and `apple-blend-off`. They stand in `components/bundle.css`. The code's `--font` is `font-reading` here. The House theme's full book, in the owner's words, is the next section.
