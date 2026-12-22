# Fields

What a person types in, the label over it, the one search, the ask bar, and every menu and select.

**Objects.** `Input` (`mono`, `bad`), `Textarea` (`small`, `mono`), `Field` (`label`, `help`, `hint`), `Search`, `Ask`, `Switch`, `Tick`, `Toggle`, `Select` (`bare`), `Combo`, `Dropdown`, `MenuItem`, `MenuLabel`, `MenuList`, `MenuSwitch`, `MenuStep`, `Submenu`, `Suggest`, `Range`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** A `Field` names its control and never wraps it. A code or a key takes `mono`; a value it cannot take, `bad`. A form's choice is a `Select`, never the system's list. Menus float with `shadow`, rows at `list-row`.

**You provide.** `value` and `onChange`; a `Field` its `label`; a `Select` its `options`.

**The example.** The House theme reference's own "Fields" examples, live, in the face the page is on.
