# TestPieces

The pieces of a test's results: a picture of what was seen, steps and verdicts.

**Objects.** `Shot`, `Table`, `Td`, `Rank`, `Verdict`, `Honest`, `Item` with a status `Dot`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** A `Shot` stands small beside its words and whole on a press. A verdict takes the ok or the warn colour, and always its words too.

**You provide.** The picture's `src` and its `words`.

**The example.** The House theme reference's own "A test's pieces (Engine Walk)" examples, live, in the face the page is on.
