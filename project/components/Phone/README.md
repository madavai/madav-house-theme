# Phone

The phone pages: the same objects wearing the phone setting, every press a finger's reach.

**Objects.** Every object, under `data-phone` on the page's root (and `data-text` for its text size); `PageBar`, `SidebarOpen`, `PageBack`, `Page small`, `Rows things`, `Button float`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** Set `data-phone` beside `data-theme`: the margin becomes `space-4`, every press and row stands at `touch`, a boxed press turns round on the accent edge, a list of things is compact `Rows`, never a `Deck`. The one main button floats at the foot's right.

**You provide.** The same props as on the computer.

**The example.** The House theme reference's own "The phone" examples, live, in the face the page is on.
