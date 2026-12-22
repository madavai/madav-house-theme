# AgentMessages

A message between agents: by its sender's face, a reply at the right.

**Objects.** `Msg` (`face`, `right`, `time`), `Said` (`to`, `lit`), `Avatar`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** A reply stands on the accent's tint; the tag of who it is for leads it in the accent ("@watcher").

**You provide.** The sender's face and name, the time, the words.

**The example.** The House theme reference's own "Messages between agents" examples, live, in the face the page is on.
