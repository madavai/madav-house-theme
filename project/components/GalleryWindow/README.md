# GalleryWindow

A large window to start something new: how to start, a search over a grid, the pick beside it, then create.

**Objects.** No piece of its own: `Pop` (`size` l), `Section`, `Deck`, `Tile` (`on`), `Search`, `Card`, `TileShow`, `Facts`, `Button`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** Compose it from these pieces as the example does. Every large window has a press at its head that fills the screen and brings it back, beside its close.

**You provide.** The ways to start, what the grid holds, the pick's own facts, and what the main button does.

**The example.** The House theme reference's own "The gallery window, ready to compose from" examples, live, in the face the page is on.
