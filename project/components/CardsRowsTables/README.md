# CardsRowsTables

The page, a section, the one card, the one row and the table.

**Objects.** `Page`, `Section`, `Card` (`empty`, `bad`, `ok`, `accent`, `fold`), `Strip`, `Row`, `Tail`, `Tile`, `TileHead`, `TileName`, `TileSub`, `TileChips`, `TileFoot`, `Deck` (`list`, `row`), `DeckView`, `Views`, `Rows`, `Item`, `Options`, `List`, `Li`, `Lh`, `Table`, `Th`, `Tr`, `Td`, `Sideways`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** Every list of things is cards in a `Deck` (tiles or a list) on the computer and `Rows` of `Item`s on the phone. Every card in a grid is one size. A box rests on `panel` with one `line` hairline, the `radius` corner and `shadow-rest`. Nothing to show is `Card empty`.

**You provide.** A card its name, one line, chips and foot; a row its `name`, `sub`, an icon and what stands at its right.

**The example.** The House theme reference's own "Cards, rows and tables" examples, live, in the face the page is on.
