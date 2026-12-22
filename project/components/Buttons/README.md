# Buttons

Every press: a word, a glyph, a dial, send, and a press with its ▾ as one piece.

**Objects.** `Button` (`kind`: `primary`, `danger`, `apple`; `on`; `float`), `IconButton` (`danger`, `on`, `round`, `boxed`, `accent`, `live`; `title` always), `Dial` (`on`), `Send`, `Split` (`primary`), `Seg`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** One main button a page (`kind="primary"`, the accent); the outlined `Button` for the rest; a `Dial` or an `IconButton` where a plain press does. Every press stands at `control`; a disabled one fades to `faded` and takes no tint. A control says exactly what happens ("Delete this session"). A press is never a link.

**You provide.** Its words or its glyph (a lucide glyph as the child), `onClick`, and for an `IconButton` its `title`.

**The example.** The House theme reference's own "Buttons and dials" examples, live, in the face the page is on.
