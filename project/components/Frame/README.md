# Frame

The window's frame: the floating sidebar, the top bar with its tabs, and the panes beside the Transcript.

**Objects.** `Sidebar`, `SidebarOpen`, `SidebarFolded`, `PageBack`, `PageBar`, `TopBar`, `Tabs`, `PageTabs`, `SessionMark`, `Pane` (`fill`, `on`), `PaneTab`, `PaneBar`, `PaneEmpty`, `Gutter`, `Tree`, `TreeRow`, `Editor`, `DiffView`, `Note`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** The sidebar stands `sidebar` wide, a `sidebar-gap` from the main column; the page you are on takes the accent words, the tint and a bar at its left. The open tab takes the firmer accent edge on `tab-on`. A pane opens at `pane` and never narrower than `pane-min`.

**You provide.** The rows, the tabs and the pane bodies.

**The example.** The House theme reference's own "The frame" examples, live, in the face the page is on.
