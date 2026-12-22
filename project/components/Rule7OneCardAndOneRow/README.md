# Rule7OneCardAndOneRow

Every card in a grid is the same size. The same row is used for lists and settings: an icon, the name, one line, and at the right a status, a button or a switch. In a list the line is cut short, whole under the pointer; a setting's explanation - a switch, a menu to pick from or a field at its right - stands whole; a row with only its ⋮ of actions keeps its line cut.

Rule 7 of the eight every Madav screen follows: One card and one row.

**Tokens.** `card-padding`, `card-min`, `grid-gap`, `row-padding`, `icon-box`.

**How to keep it.** A card is a `Tile` in a `Deck` (`TileHead`, `TileName`, `TileSub`, `TileChips`, `TileFoot`); a row is an `Item` in `Rows`. `DeckView` switches tiles and list.

**The example.** The House theme reference's own example for this rule, live, in the face the page is on.
