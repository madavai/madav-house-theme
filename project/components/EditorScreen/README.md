# EditorScreen

A whole editor: the pages, the canvas, the data sheet, the insert bar and the properties panel, as they stand together.

**Objects.** `Stage`, `DataGrid`, `Picks`, `Swatches`, `Card` (`fold`), `Button`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** Its head holds a few presses and the one main button. Nothing lies over the page.

**You provide.** What each piece asks for; the editor's own work is the product's.

**The example.** The House theme reference's own "An editor, all its pieces together" examples, live, in the face the page is on.
