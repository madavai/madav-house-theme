# Chips

A short label, and a filter or an answer you press.

**Objects.** `Chip` (`tone`: `ok`, `warn`, `danger`, `accent`, `free`; `onRemove` with `removeTitle`; `cut`; `setting`), `Choice` (`tone`, `on`, `radio`, `tick`), `Band`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** A `Chip` only says; a `Choice` is pressed. Tones say a meaning only (`ok`, `warn`, `bad`). A row of equal choices is a `Band`. A chip stands at `chip-height` on the small corner.

**You provide.** The words; for a `Choice` its `on` state and `onClick`.

**The example.** The House theme reference's own "Chips and choices" examples, live, in the face the page is on.
