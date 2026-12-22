# Transcript

One exchange in a session: what was said, the engine's work, code, a diff, a plan, rendered writing.

**Objects.** `Msg` (`user`, `right`), `Said`, `Work`, `End`, `Thought`, `ThoughtLine`, `Tool` (`state`, `mono`), `Code` (`prompt`, `out`, `bad`, `inline`), `Diff`, `Fields`, `Plan`, `Prose`, `Facts`, `Fact`, `Toast`, `ToastHost`. Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** The person's words stand at the right on the tint. A tool line's glyph takes its state's colour: running plain, waiting `warn`, done `ok`, failed `bad`. A command stands on a tinted strip with its prompt. Written answers keep `measure`.

**You provide.** The words, or Markdown for `Prose`; a tool line its `name`, `state` and what it worked on.

**The example.** The House theme reference's own "The Transcript" examples, live, in the face the page is on.
