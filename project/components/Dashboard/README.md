# Dashboard

A dashboard and its records: a table in pages, a record opened at the side, figures, charts, and the dates they cover.

**Objects.** `Pager` (`total`, `more`, `busy`), `Drawer` (`sub`, `menu`, `tabs`), `Stat` (`change`, `trend`, `failed`), `Chart` (`kind`: `line`, `area`, `bars`, `stacked`, `ranked`; `spark`, `reading`, `failed`, `empty`), `DateRange`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** Figures stand in one `Deck row`, each a `Stat` that opens its page when pressed. A change takes the ok or the bad colour only where the page says which way is good. A `Chart` carries its own table folded under it. A long table ends in a `Pager`; a row pressed opens its record in a `Drawer`, and the row stays chosen.

**You provide.** A figure its `name` and `figure`; a chart its `labels` and `series`; a pager its `page` and `size`; a drawer its title and body.

**The example.** The House theme reference's own "A paged table, a record's drawer, a dashboard's figures and charts, the dates a page reads" examples, live, in the face the page is on.
