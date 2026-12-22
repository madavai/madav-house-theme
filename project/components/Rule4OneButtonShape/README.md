# Rule4OneButtonShape

Every button, field and dropdown is the same height, and in a row of controls everything you press stands at it. Three kinds: the one main button on a page (in the accent), the outlined button, and the plain button (a word or a glyph with no box). Beside them Sign in with Apple, as Apple allows it: the same shape, white in the dark face and black in the light, Apple's own logo and words. On the box: the Session panel's glyph and the sun or moon on the top bar; Side chat, the pane buttons and ⋮ in the Session panel's first row (on the top bar only in a window too narrow for the panel, with Remote); the hidden sidebar's M and + (the back arrow and the tabs' + and × stay plain). The panel's glyph wears the accent always, its tint while the panel stands; a pane's button and ⋮ only while its pane is open; Remote only while the session is on Remote.

Rule 4 of the eight every Madav screen follows: One button shape.

**Tokens.** `control`, `list-row`, `touch`, `button-padding`, `field-padding`, `control-gap`, `faded`.

**How to keep it.** `Button kind="primary"` once a page; `Button` outlined; `Dial` or `IconButton` plain; `IconButton boxed` for a glyph pressed at a head's right.

**The example.** The House theme reference's own example for this rule, live, in the face the page is on.
