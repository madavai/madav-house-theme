# WaitingCard

The card that waits for the person at the foot of a session, and a dialog.

**Objects.** `Pop` (`size`: small, middle, large; `dock`, `inline`, `tail`, `count`, `keys`), `Options` (`multi`, `other`), `Ask`, `Strip`, `Help`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** A docked card stands in the flow at the column's width, no taller than `dock-cap`, resting as a box; only a floating dialog casts `shadow` over `scrim`. A question's answers are numbered.

**You provide.** Its `title`, its body and the buttons at its foot.

**The example.** The House theme reference's own "The card that waits" examples, live, in the face the page is on.
