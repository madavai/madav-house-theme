# SessionPanel

The Session panel: the mirror of the sidebar at the window's right, each section in a box of its own.

**Objects.** `SidePanel`, `SideBox`, `List`, `Li` (`figures`, `line`, `toggled`, `aside`), `Lh`, `Meter`, `Ring`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** It stands `session-panel` wide and is not drawn in a window narrower than `session-panel-floor`. Its first row of boxed presses stays put while its sections scroll.

**You provide.** Its sections and their rows.

**The example.** The House theme reference's own "The Session panel" examples, live, in the face the page is on.
