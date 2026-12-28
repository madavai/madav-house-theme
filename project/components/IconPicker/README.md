# IconPicker

A large window to choose an icon: a search over every glyph, the chosen one beside it as it will be drawn, its line and its colour.

**Objects.** `Pop` (`size` l), `Search`, `Picks` (`grid`), `Card`, `Range`, `Swatches`, `Button`; `everyGlyph` for the glyphs, read when the window opens. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** Compose it from these pieces as the example does. The glyphs never move. They are many: read them only when the window opens.

**You provide.** What the icon is for, the colours offered, and what the main button does with the pick.

**The example.** The House theme reference's own "The icon picker, ready to compose from" examples, live, in the face the page is on.
