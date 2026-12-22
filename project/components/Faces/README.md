# Faces

An agent's face: one of the owner's own pictures in a round frame, and a team's faces.

**Objects.** `Avatar` (`face`, `sex`, `look`, `size`: glyph, card, strip; `working`, `on`, `onPick`), `Avatars` (`fill`), `FaceList`; `faceChoices`, `faceName`, `madavRobot`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** A face is always round, never a square, never a drawing. Where nobody chose one it is the Madav Robot. A team stands a quarter over each other, four then a `Chip` +N. The pictures live inside the bundle.

**You provide.** An agent's `name` and, when chosen, its `face`.

**The example.** The House theme reference's own "Faces" examples, live, in the face the page is on.
