# DashboardPage

A whole dashboard ready to compose from: the page as wide as its window, its filters in words, its figures, a chart and a table.

**Objects.** `Page` (`full`), `Filters` (`of`, `items`), `Deck` (`row`), `Stat`, `Chart`, `Table`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** Only for a dashboard or a long table, never a page you read. Filters stand in words under the head, or behind the Filter glyph on a page of cards: one or the other, never both.

**You provide.** `Page full`; each filter its `name`, its `value` and its menu, `on` while it narrows the page.

**The example.** The House theme reference's own "A page as wide as its window" examples, live, in the face the page is on.
