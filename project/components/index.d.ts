// Madav House theme - the objects' types, generated from packages/ui/src/objects (documentation). In the bundle every export below is a key of window.Madav.

// ---- button ----
export interface ButtonProps extends ComponentProps<'button'> {
    kind?: 'plain' | 'primary' | 'danger' | 'apple';
    on?: boolean;
    float?: boolean;
}
/** `float` (the owner, 2026-10-27: "on the phone pages, a page's one main button floats at the bottom right, in the House
 *  look"): a phone page's one main button, the last thing on its page - it rests at the page's foot, at its right, and
 *  stays there over the page as it scrolls, in a thumb's reach, with the floating shadow, as Claude's phone app has its
 *  New session; its page stands at least the screen's height and keeps its room at the foot. Only `primary` floats.
 *  `apple` (the owner, 2026-10-29: "Apple's own style: a white button on the dark screen, a black one on the light
 *  screen, with Apple's own logo"): Sign in with Apple as Apple's guide allows a button of one's own - the House shape,
 *  its ground pure white or pure black, its words the other, Apple's own logo file before them, as tall as the button.
 *  Its words are only Apple's own: Continue with Apple (or Sign in with Apple, Sign up with Apple). */
export declare function Button({ kind, on, float, className, type, children, ...rest }: ButtonProps): import("react").JSX.Element;
export interface IconButtonProps extends ComponentProps<'button'> {
    danger?: boolean;
    on?: boolean;
    round?: boolean;
    boxed?: boolean;
    accent?: boolean;
    live?: boolean;
    title: string;
}
/** `round` only for the M and its rail, and the phone's sidebar arrows (Sidebar over, SidebarOpen; rule 3); `boxed` stands it on the Surface (the top bar's presses, the folded rail);
 *  `accent`, on the box, wears the accent always - the open tab's edge, its glyph in the accent - and the accent tint
 *  while `on` (the top bar's Side chat and ⋮); `live` breathes while work runs. */
export declare function IconButton({ danger, on, round, boxed, accent, live, className, type, title, ...rest }: IconButtonProps): import("react").JSX.Element;
export interface DialProps extends ComponentProps<'button'> {
    on?: boolean;
}
/** A plain word you press: on the ask bar, one that opens a setting (the mode, the model, the effort: their menus, or
 *  Ctrl+Shift+M, I and E); on a line, an action of its own (a running step's Run in background). */
export declare function Dial({ on, className, type, ...rest }: DialProps): import("react").JSX.Element;
/** The words a dial names (the folder, the branch, the model): its glyph as it stood, and its words cut short with "…"
 *  when the row has no room - the dial's title holds them whole (dialTip). Used by Dropdown as="dial" and the model
 *  picker's trigger. */
export declare function DialWords({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
/** A dial's tip (the manners: words cut short stand whole on hover): the whole of its words first, then what the page
 *  says of it - unless that already holds them. Words that are only a mark ("⋯") are named by the dial's label. */
export declare function dialTip(words: ReactNode, tip?: string, label?: string): string | undefined;
/** A press and its menu as one piece: the mic and its settings. Each half keeps its own press. `primary`: the main
 *  button and its ▾ as one accent piece - a `Button kind="primary"`, then a `Dropdown as="primary"` (Allow once ▾). */
export declare const Split: ({ primary, className, ...r }: ComponentProps<"span"> & {
    primary?: boolean;
}) => import("react").JSX.Element;
export declare function Send({ className, type, ...rest }: ComponentProps<'button'>): import("react").JSX.Element;

// ---- picks ----
export interface PickItem<T extends string = string> {
    id: T;
    label: string;
    of: Glyph;
    disabled?: boolean;
}
export interface PicksProps<T extends string> {
    label: string;
    items: ReadonlyArray<PickItem<T>>;
    value?: T;
    onPick: (id: T) => void;
    look?: 'tiles' | 'bar' | 'grid';
    onSure?: (id: T) => void;
    tail?: ReactNode;
}
/** Where a key moves among `n` picks standing `line` to a row, from pick `at`, stepping over those switched off (`off`):
 *  a row of them (`line` 0) goes round at its ends, as a menu does; a grid stops at its edges, up and down keeping the
 *  column. The same pick when there is nowhere to go, -1 for any other key. Pure. */
export declare function nextPick(key: string, at: number, n: number, line: number, off: (i: number) => boolean): number;
/** One Tab stop, then the arrows (nextPick), Home and End. In `tiles` the arrows choose as they go, as radio buttons do; in
 *  `bar` and `grid` they only walk, and Enter or Space picks. `onSure`: a double press, or Enter on the chosen one (the icon
 *  picker's Use this icon). `bar`: what does not fit goes behind More, the last stop of its walk, as a page's tabs do - one
 *  switched off is left out there (rule 8); `tail` stands at its end (the zoom). A word too long is cut, whole under the
 *  pointer; on the phone a tile's goes on to a second line. */
export declare function Picks<T extends string>({ label, items, value, onPick, look, onSure, tail }: PicksProps<T>): import("react").JSX.Element;

// ---- swatches ----
export interface SwatchesProps {
    label: string;
    colours: ReadonlyArray<{
        name: string;
        value: string;
    }>;
    value: string;
    onChange: (hex: string) => void;
}
/** One Tab stop for the row, the arrows choosing as they go, round at its ends, as radio buttons do; each colour says its
 *  name under the pointer and to a screen reader, never its code. The last square, a stop of its own, opens the picker; it is
 *  the chosen one, and says the colour's code, while the colour is none of the row's. */
export declare function Swatches({ label, colours, value, onChange }: SwatchesProps): import("react").JSX.Element;

// ---- glyphs ----
/** "ShoppingCart" as a person reads it, "Shopping cart"; "Clock3" "Clock 3"; "AArrowDown" "A arrow down". Pure. */
export declare const glyphName: (id: string) => string;
/** All of them, by name, read once; a reading that failed is tried again the next time it is asked. */
export declare const everyGlyph: () => Promise<PickItem[]>;

// ---- chip ----
export type Tone = 'ok' | 'warn' | 'danger' | 'accent' | 'free';
export interface ChipProps extends ComponentProps<'span'> {
    tone?: Tone;
    onRemove?: () => void;
    removeTitle?: string;
    cut?: boolean;
    setting?: boolean;
}
/** `onRemove` puts a small × at the chip's end (an extra folder, a filter you can drop); `cut` (and a ×) lets its words be cut
 *  short where its row gives way (the whole in its title); `setting`: a setting's On or Off said, not pressed (a details
 *  page) - its row reads as a switch's, on the phone whole. */
export declare function Chip({ tone, onRemove, removeTitle, cut, setting, className, children, ...rest }: ChipProps): import("react").JSX.Element;
export interface ChoiceProps extends ComponentProps<'button'> {
    tone?: Tone;
    on?: boolean;
    radio?: boolean;
    tick?: boolean;
}
/** A chip you press: a filter, an answer, a pick. `on` is the chosen one (the accent edge); `radio` is an answer in a
 *  journey, at the control height; `tick`: an on-or-off chip, its Tick inside before the words (the worktree). */
export declare function Choice({ tone, on, radio, tick, className, type, children, ...rest }: ChoiceProps): import("react").JSX.Element;

// ---- field ----
export declare const useField: () => {
    control: string;
    label: string;
    hint?: string;
} | null;
export interface InputProps extends ComponentProps<'input'> {
    mono?: boolean;
    bad?: boolean;
}
export declare function Input({ mono, bad, className, ...rest }: InputProps): import("react").JSX.Element;
/** `small`: a box of about three lines, for one short line of words (what an agent is for); its handle still grows it.
 *  `mono`: lines of code or keys in the code font, as Input's (an environment's variables, in .env form). */
export declare function Textarea({ small, mono, className, ...rest }: ComponentProps<'textarea'> & {
    small?: boolean;
    mono?: boolean;
}): import("react").JSX.Element;
export interface FieldProps extends ComponentProps<'div'> {
    label: ReactNode;
    hint?: ReactNode;
    fixit?: ReactNode;
    help?: ReactNode;
}
/** A label over a control, with an optional quiet hint and, when something is wrong, the line that says what. The
 *  label names its control by id, never by wrapping it: a press on the label's words reaches only that control - not
 *  the first button inside what it holds (a menu's row, a Check again). `help`: the `?` one small step after the label,
 *  its tip headed by the label - the same beside every label. */
export declare function Field({ label, hint, fixit, help, className, children, ...rest }: FieldProps): import("react").JSX.Element;
export interface SearchProps extends ComponentProps<'input'> {
    onSearch?: (q: string) => void;
}
/** The one pill: an input with the glass. Enter calls onSearch. */
export declare function Search({ className, onSearch, onKeyDown, ...rest }: SearchProps): import("react").JSX.Element;
export interface AskProps extends ComponentProps<'form'> {
    rows?: ReactNode;
    tail?: ReactNode;
    input: ComponentProps<'textarea'>;
    hint?: ReactNode;
    above?: ReactNode;
    send?: ReactNode;
}
/** The ask bar, as Claude Code's desktop draws it: a box holding what sits above the words (attachments, a queued
 *  line) and the words (`input`: the textarea's own props) with send at their right (the Enter hint while there is
 *  nothing to send); under the box one row - the controls on the left, `tail` on the right. */
/** The ask bar. Its box fits its words however they came (typed, dictated, pasted, a draft brought back, a picked
 *  command): as tall as they are, up to half the window, then it scrolls inside, as Claude's own box does (the sheet's
 *  `field-sizing: content`, so a value set from outside grows it too). */
export declare function Ask({ className, rows, tail, input, hint, above, send, ...rest }: AskProps): import("react").JSX.Element;
/** A six-digit code, a digit a box (the sign-up's code, the web's confirm-it-is-you code; the owner, 13 Nov 2026): typing
 *  moves on, Backspace goes back, a pasted code fills the boxes; `value` the digits so far, `onEnter` once all are in;
 *  `bad` the edge of its Field's fixit. Its Field's label names the first box; each says which digit it holds. */
export declare function CodeBoxes({ value, onChange, onEnter, bad, length }: {
    value: string;
    onChange: (digits: string) => void;
    onEnter?: () => void;
    bad?: boolean;
    length?: number;
}): import("react").JSX.Element;

// ---- switch ----
export interface SwitchProps extends Omit<ComponentProps<'button'>, 'onChange'> {
    on: boolean;
    onChange: (on: boolean) => void;
    label: string;
}
export declare function Switch({ on, onChange, label, className, ...rest }: SwitchProps): import("react").JSX.Element;
export declare function Tick({ on, onChange, label, className, ...rest }: SwitchProps): import("react").JSX.Element;
/** Words beside a switch or tick, as one clickable line. */
export declare function Toggle({ children, control, className, ...rest }: {
    children: ReactNode;
    control: ReactNode;
    className?: string;
    title?: string;
}): import("react").JSX.Element;

// ---- icon ----
export interface DotProps extends ComponentProps<'span'> {
    tone?: 'ok' | 'warn' | 'bad' | 'accent' | 'off';
    live?: boolean;
    ring?: boolean;
    empty?: boolean;
    rank?: number | 'muted';
    blank?: boolean;
}
export declare function Dot({ tone, live, ring, empty, rank, blank, className, ...rest }: DotProps): import("react").JSX.Element;
export type Glyph = ComponentType<{
    className?: string;
    'aria-hidden'?: boolean;
    strokeWidth?: number;
    color?: string;
}>;
export interface IcProps {
    of: Glyph;
    size?: 'md' | 'lg' | 'show';
    weight?: number;
    ink?: string;
    tone?: 'muted' | 'accent' | 'ok' | 'warn' | 'bad' | 'merged';
    label?: string;
    className?: string;
}
/** A glyph at the one icon size (`lg` a large one: the team room's people glyph). `label`: a glyph that means something on its own (an archived session's
 *  box) says it under the pointer and to a screen reader - a label, never a press. `show`: a glyph being
 *  chosen, large in its preview, with the line's `weight` and the `ink` it will be drawn in (the icon picker's alone). */
export declare function Ic({ of: Glyph, size, weight, ink, tone, label, className }: IcProps): import("react").JSX.Element;
/** Madav's mark, the M: `sm` in the hidden sidebar's round press. */
export declare function Mark({ size, className }: {
    size?: 'sm' | 'lg';
    className?: string;
}): import("react").JSX.Element;
/** Madav's name, the blue MADAV word: plain at the head of the sidebar; `lg` heading a screen (the sign-in card). Its
 *  picture's own size is written on it (618 x 109), so every browser knows its shape before it loads (the owner,
 *  2026-10-28: on his iPhone the word stood at no width). */
export declare function Wordmark({ size, className }: {
    size?: 'lg';
    className?: string;
}): import("react").JSX.Element;
export interface FaceProps extends ComponentProps<'span'> {
    src?: string;
    initial?: ReactNode;
    md?: boolean;
    lg?: boolean;
}
/** A round picture, or the initial when there is none - or when the picture does not load (the owner, 2026-10-28: a
 *  refused picture left an empty blue circle). `lg`: heading a screen, the M's large size (the phone's Profile, its
 *  picture from the sign-in: the owner, 2026-10-31, "display profile photo"). */
export declare function Face({ src, initial, md, lg, className, ...rest }: FaceProps): import("react").JSX.Element;
export type LogoProps = {
    name: string;
    className?: string;
} & ({
    id: string;
    mark?: ReactNode;
    sm?: boolean;
    href?: never;
} | {
    id: Channel;
    href: string;
    mark?: never;
    sm?: never;
});
export declare function Logo({ id, name, mark: given, sm, href, className }: LogoProps): import("react").JSX.Element;
/** A colour as a small square: a House token (`token`, the reference) or any colour a theme holds (`value`), its
 *  see-through part over the check. With `onChange` it is a press, named by `title`: it opens the colour picker
 *  floating against it, shows the colour live while it is open, and gives the new colour, as hex, once it closes.
 *  Its colour is written on the square itself, so it shows from the first paint - in the House theme document too.
 *  `any`: the last of a row (`Swatches`), every hue on it instead of one colour. */
export declare function Swatch({ token, value, title, onChange, any, className }: {
    any?: boolean;
    token?: string;
    value?: string;
    title?: string;
    onChange?: (hex: string) => void;
    className?: string;
}): import("react").JSX.Element;
/** A product's own icon (the owner, 2026-12-11: "aligned with the proposer"): the picture its card names, as the host
 *  serves it - an <img>, so nothing in it runs and nothing of it is put into the page as markup - square on the box
 *  corner, resting forward as every box; the product's colours stand only inside it. Three sizes, an agent's face's:
 *  the card's (`card`, the Store's tile), the strip's (`strip`, heading its page) and a glyph's (`glyph`, its tab and its
 *  frame's head: the small corner, no box). With no picture, or one that does not load, the name's first letter on the
 *  tint, as a person's `Face`. `label`: it says the product's name under the pointer and to a screen reader; where the
 *  name stands beside it, none. */
export declare function ProductIcon({ src, name, size, label, className }: {
    src?: string;
    name: string;
    size?: 'glyph' | 'card' | 'strip';
    label?: boolean;
    className?: string;
}): import("react").JSX.Element;
/** The last five jobs as dots, newest right: finished, failed, or no job yet (null). */
export declare function Dots({ marks, label, className }: {
    marks: Array<boolean | null>;
    label?: string;
    className?: string;
}): import("react").JSX.Element;
/** What a file is, as people know it (the owner's kinds, 2026-10-08). */
export type FileKind = 'pdf' | 'word' | 'sheet' | 'slides' | 'page' | 'text' | 'picture' | 'file';
/** A file's kind as Madav's own mark - no maker's logo: a PDF, a Word document, a spreadsheet and a presentation filled in
 *  the colour people know them by, the glyph white; a page and a picture quieter, on the white box; a text in the second
 *  ink; anything else the plain glyph. `label` names it under the pointer and to a screen reader. */
export declare function FileMark({ kind, label, className }: {
    kind: FileKind;
    label?: string;
    className?: string;
}): import("react").JSX.Element;
/** A glyph on a round accent tint heading a step (an envelope, an hourglass, a page): what the step is about at a glance. */
export declare function Badge({ of: Glyph }: {
    of: Glyph;
}): import("react").JSX.Element;

// ---- marks ----
export interface Mark {
    path: string;
    hex: string;
}
export declare const MARKS: Record<string, Mark>;
/** Providers and makers Simple Icons has no mark for: their initial stands in. */
export declare const LETTERS: ReadonlySet<string>;
/** Madav's channels, the makers' own marks as a link to Madav's page there (Logo `href`; the owner, 2026-10-28: "the
 *  three makers' own icons in one colour"), each as its maker allows it: pure white in the dark face, pure black in the
 *  light (--channel-ink). YouTube's and Instagram's from Simple Icons (CC0; their makers' brand pages:
 *  youtube.com/howyoutubeworks/resources/brand-resources, about.meta.com/brand/resources/instagram). LinkedIn's is
 *  LinkedIn's own file, unchanged - brand/InBug-White.png and InBug-Black.png from brand.linkedin.com's in-logo.zip,
 *  under LinkedIn's [in] Logo terms (brand.linkedin.com/in-logo: as a link to a LinkedIn page, in a row of social icons,
 *  in one of its three colours, never recoloured, reshaped or joined to words) - so it has no path: the face picks its
 *  file (--channel-linkedin). */
export type Channel = 'linkedin' | 'youtube' | 'instagram';
export declare const CHANNELS: Record<Channel, string | null>;
/** A near-black mark stands on the light plate, so it reads in the dark face too. */
export declare const darkMark: (hex: string) => boolean;
/** The ways in's makers' marks, before their words on the sign-in page's buttons (`WayMark`; the owner, 13 Nov 2026, on
 *  the Builder's sign-in mock: "implement directly"), each as its maker asks: Google's G in its four colours, as on
 *  Google's own sign-in button; GitHub's mark in the button's ink (Simple Icons, CC0); Microsoft's four squares in their
 *  colours. Apple's stands in its own button (`Button kind="apple"`). */
export type WayMarkId = 'google' | 'github' | 'microsoft';
export declare const WAY_MARKS: Record<WayMarkId, {
    box: string;
    paths: ReadonlyArray<readonly [string, string | null]>;
}>;

// ---- avatar ----
/** Male or female (the owner, 2026-10-09: "M or F ... Default it to M"): which faces the list shows, and which a name picks from. */
export type Sex = 'm' | 'f';
/** Who wears a face: its name, and what Madav keeps beside it - the face chosen, or the sex and the look of older records. */
export interface Wearer {
    name: string;
    sex?: Sex;
    look?: number;
    face?: string | null;
}
/** The Madav Robot (the owner, 2026-10-10): the face wherever nobody chose one, and the first in the list. */
export declare const madavRobot = "robot-01";
/** The list a press on a face opens (the owner, 2026-10-10): the Madav Robot at the top, then the faces of the chosen sex only. */
export declare const faceChoices: (sex?: Sex) => string[];
/** What a face is called under the pointer and to a screen reader: "Madav Robot", "Man 7", "Woman 12". */
export declare function faceName(id: string): string;
/** A person for a name: what a new agent starts on in its room (saved as its `face`), and what an older record's sex
 *  and look draw - one name, one face, the same every time. */
export declare function personFor(name: string, sex?: Sex, look?: number): string;
/** The face it wears: the one chosen, while Madav ships it; else, with a sex or a look on record, a person of that sex
 *  by its name; else - nobody chose - the Madav Robot. */
export declare function faceOf({ name, sex, look, face }: Wearer): string;
export interface AvatarProps extends Wearer {
    size?: 'glyph' | 'row' | 'card' | 'strip';
    working?: boolean;
    on?: boolean;
    onPick?: () => void;
    title?: string;
    className?: string;
}
/** `size`: the row (`--avatar`), the card's head, the strip (a room's own face), or a glyph's - where a glyph stands (a
 *  tab): there it is a mark, named by what it stands beside and never a press. `working`: a session runs as it - a
 *  screen reader hears it; the face stays as it is. `onPick`: the face is a press (a button) - "Choose a face" on an
 *  agent's own, which opens the list; in the list, the face it gives, the chosen one `on` (the accent edge). `title`:
 *  what it says under the pointer and to a screen reader in place of the agent's name (a face's own name in the list). */
export declare function Avatar({ name, sex, look, face, size, working, on, onPick, title, className }: AvatarProps): import("react").JSX.Element;
/** How many of `n` faces stand in `room` px: each `face` wide, each after the first a quarter over the last; when not all
 *  fit, room is kept for the +N chip (`chip`, its step before it included). One at least. Pure, so a test reads it. */
export declare function fitFaces(room: number, face: number, chip: number, n: number): number;
/** A team: its faces overlapping by a quarter, each ringed in the panel, then a Chip +N for the rest. Four at most; `fill`
 *  (a team's faces on a line of their own: its card) as many as that line holds, counted again as it changes size. */
export declare function Avatars({ agents, size, fill, className }: {
    agents: ReadonlyArray<Wearer & {
        working?: boolean;
    }>;
    size?: AvatarProps['size'];
    fill?: boolean;
    className?: string;
}): import("react").JSX.Element;
/** The list of faces a person chooses from, in the page's `Pop`: pictures, not a menu's lines - the Madav Robot first,
 *  then the men (M) or the women (F) only; each a press named under the pointer, the chosen one (`value`) on the accent
 *  edge. `onPick` gets the face's name, which the page keeps as the agent's `face`. */
export declare function FaceList({ sex, value, onPick, className }: {
    sex?: Sex;
    value?: string | null;
    onPick: (face: string) => void;
    className?: string;
}): import("react").JSX.Element;

// ---- tile ----
export interface TileProps extends ComponentProps<'div'> {
    on?: boolean;
    inert?: boolean;
}
/** A tile: a div, because a tile holds controls of its own (a button cannot). With onClick it is pressable from
 *  the keyboard too; `inert` keeps the box but not the press (a tile that only shows). */
export declare function Tile({ on, inert, className, onClick, onKeyDown, ...rest }: TileProps): import("react").JSX.Element;
/** The card's head: `icon` in its box (white, resting forward, like a little app icon), or a `mark` that is its own
 *  little icon (a FileMark), or a `face` (an agent's Avatar or a team's Avatars, in their own round frames, no box),
 *  then the name. */
export declare const TileHead: ({ icon, mark, face, className, children, ...r }: ComponentProps<"div"> & {
    icon?: ReactNode;
    mark?: ReactNode;
    face?: ReactNode;
}) => import("react").JSX.Element;
/** The card's name: one line beside its mark, cut short with its whole under the pointer (a team's under its faces wraps whole). */
export declare const TileName: ({ className, ...r }: ComponentProps<"span">) => import("react").JSX.Element;
/** The card's line: two lines in a tile, one in a list; cut short, its whole stands under the pointer (the manners) -
 *  measured as it shows, as its box changes, and again as the pointer comes to it (a font that arrived late re-wraps
 *  the words inside a box that keeps its size). */
export declare function TileSub({ className, title, children, onMouseEnter, ...r }: ComponentProps<'span'>): import("react").JSX.Element;
/** What a document looks like, under its name (the owner, 28 Dec 2026, his yes to "for documents only"; the pick in a gallery window too, as he was shown): its first page
 *  (`src`), or its first figures (`figures`, up to four, as lying bars, highest first), or - with neither yet, or a picture
 *  that does not load - what the page says instead (its children). One shape in every card, so a grid stays even; a list
 *  leaves it out. `label` says what it shows to a screen reader. */
export declare function TileShow({ src, figures, format, label, children }: {
    src?: string;
    figures?: ReadonlyArray<readonly [string, number]>;
    format?: (v: number) => string;
    label: string;
    children?: ReactNode;
}): import("react").JSX.Element;
export declare const TileChips: ({ className, ...r }: ComponentProps<"div">) => import("react").JSX.Element;
export declare const TileFoot: ({ className, ...r }: ComponentProps<"div">) => import("react").JSX.Element;
/** The grid of cards; `list`: the same cards one to a row in one box - what a tile holds, on one line, or, where that no
 *  longer fits, its chips and its foot under its words; `row`: a few cards in one row across the full width, two to a row
 *  in a small window (a page's figures). */
export declare const Deck: ({ list, row, className, ref, children, ...r }: ComponentProps<"div"> & {
    list?: boolean;
    row?: boolean;
}) => import("react").JSX.Element;
export declare const Band: ({ className, ...r }: ComponentProps<"div">) => import("react").JSX.Element;
export type DeckLook = 'tiles' | 'list';
/** How a page's cards stand, tiles or a list: two glyphs on a track, each named under the pointer (the owner, 2026-10-08). */
export declare function DeckView({ value, onChange }: {
    value: DeckLook;
    onChange: (look: DeckLook) => void;
}): import("react").JSX.Element;
export interface ViewsProps {
    of: string;
    none: boolean;
    filter?: ReactNode;
    filtering?: boolean;
    sort?: ReactNode;
    look?: DeckLook;
    onLook?: (look: DeckLook) => void;
    search?: {
        value: string;
        onChange: (q: string) => void;
        label: string;
    };
}
/** A page's view controls (the owner, 2026-10-21: "in the same section of every page"): Filter, Sort, then Tiles or List,
 *  in that order, as one group at the right of its head before the page's own buttons. `filter` and `sort` hold their
 *  menus' rows (`of` names what they act on: "Filter the skills"); `filtering`: a filter is on - the Filter wears the
 *  chosen look, so a list a filter cut short is never taken for the whole. `none` (the owner, 2026-10-22: "hide them while
 *  a page has nothing yet, in one rule for every page"): the page has nothing at all yet - still reading, or none made -
 *  and they stand down; every page says it. While a filter is on they stay, so a filter that hid everything is cleared.
 *  `search` (a phone page's top row, `PageBar`; the owner, 2026-10-28: "For search, also give it a small icon. When
 *  clicked, it should pop up a search bar"): the magnifier between the Filter and the Sort; pressed, the `Search` (`label`
 *  its words) takes the whole row with a boxed × "Close the search" at its end - the × or Escape closes it and clears
 *  its words. While the page holds words it stands open with them (the owner, 2026-10-31: "Yes, like the app"): back from a
 *  row's details the list is still narrowed and says why, the keyboard down until the box is pressed. */
export declare function Views({ of, none, filter, filtering, sort, look, onLook, search }: ViewsProps): import("react").JSX.Element | null;
/** One filter: its name, what is chosen in words, `on` while it narrows, and its menu's rows. */
export interface FilterWord {
    id: string;
    name: string;
    value: string;
    on?: boolean;
    menu: ReactNode;
}
/** A dashboard's or a table's filters said in words, in a row under the page's head (the owner, 28 Dec 2026, his yes to
 *  the Builder's "Build it as pictured"): each a press with its quiet name and what is chosen ("Year All"), opening its menu ("All" its first row, the
 *  ✓ on the chosen), on the accent edge while it narrows (`on`); at the end a + whose menu holds the filters not shown
 *  (`add`). With no room the row wraps. A page has these or the Filter glyph of `Views`, never both; a page of cards and a
 *  phone page keep the glyph. */
export declare function Filters({ of, items, add }: {
    of: string;
    items: ReadonlyArray<FilterWord>;
    add?: ReactNode;
}): import("react").JSX.Element;

// ---- panel ----
export type PageProps = Omit<ComponentProps<'div'>, 'title'> & {
    title?: ReactNode;
    under?: ReactNode;
    embed?: boolean;
} & ({
    small?: false;
    full?: boolean;
    sub?: ReactNode;
    tail?: ReactNode;
} | {
    small: true;
    full?: never;
    sub?: never;
    tail?: never;
});
/** Every page: `title` and `sub` say what it is, `tail` holds its one main button, `under` its page tabs, its search,
 *  or both, the tabs first; the children are its sections. `embed` lays the same column inside another page (no scroll, no padding).
 *  `full`: a dashboard's or a table's page, as wide as its window (the owner, 28 Dec 2026) - never one you read.
 *  `small`: a phone page - its title small under its top row, no line under it, its presses in that row (`PageBar`). */
export declare function Page({ title, sub, tail, small, under, embed, full, className, children, ...rest }: PageProps): import("react").JSX.Element;
export type SectionProps = Omit<ComponentProps<'section'>, 'title'> & {
    title?: ReactNode;
    sub?: ReactNode;
    tail?: ReactNode;
    kicker?: ReactNode;
} & ({
    fold: true;
    icon?: ReactNode;
} | {
    fold?: false;
    icon?: never;
});
/** A section: its head (heading, one line, controls) then cards, a list, a table or an empty card. `kicker`: a label over
 *  its heading, in the accent (a chapter's part). `fold`: it folds by its heading, open to begin with - its `icon` before
 *  the words in the accent, the ⌄ after them. Only a folding section wears a glyph; a status dot stands in a row's glyph
 *  place (`Item`: a walk's row; `Li`: a computer in the phone's sidebar; the owner, 2026-10-27 and 2026-10-28). */
export declare function Section({ title, sub, tail, kicker, fold, icon, className, children, ...rest }: SectionProps): import("react").JSX.Element;
export interface CardProps extends Omit<ComponentProps<'div'>, 'title'> {
    title?: ReactNode;
    sub?: ReactNode;
    tail?: ReactNode;
    bad?: boolean;
    ok?: boolean;
    accent?: boolean;
    working?: boolean;
    empty?: boolean;
    lead?: ReactNode;
    big?: boolean;
    fold?: boolean;
    n?: ReactNode;
    shut?: boolean;
    says?: string;
}
/** A card: its title with a quiet sub beside it and whatever acts on it at the right, then its content. `empty` is the
 *  empty card - one centred line saying what will fill it, and the button that does. `lead`: what stands before the title
 *  (a glyph, a number in the accent); `big`: its title at a section heading's size (a row of the walk); `n` a quiet count
 *  after the title. On a meaning's tint: `ok`, `bad` (its edge too), `accent` (what the thing promises). `fold`: it folds
 *  by its head, open unless `shut`, the › at its end turning; `says`: what it holds, in a few quiet words before the ›
 *  ("Bars"), so a shut one still tells - cut before its title is, whole under the pointer. */
export declare function Card({ title, sub, tail, bad, ok, accent, working, empty, lead, big, fold, n, shut, says, className, children, ...rest }: CardProps): import("react").JSX.Element;
/** A boxed one-line row: a mark, the sentence (cut short with "…", whole on hover), the controls at the right. */
export declare function Strip({ mark, tail, className, children, ...rest }: ComponentProps<'div'> & {
    mark?: ReactNode;
    tail?: ReactNode;
}): import("react").JSX.Element;
/** `compact`: the owner's one exception (2026-10-05, the book's Exceptions) - the row above the typing box, its presses at
 *  the list row's height. No other row wears it (test/ui-shape.test.mjs holds it there). */
export declare const Row: ({ compact, className, ...r }: ComponentProps<"div"> & {
    compact?: boolean;
}) => import("react").JSX.Element;
export declare const Tail: ({ className, ...r }: ComponentProps<"div">) => import("react").JSX.Element;

// ---- rows ----
/** The box a list's rows stand in. `things`: a phone page's list of things (the owner, 2026-10-31: "Yes, phone only") -
 *  every row one line, its name cut short, even beside a switch. `guided`: a guided step's list - what a product's install
 *  or update is missing, each with where to get it (the owner, 2026-12-22: "always in full, on as many lines as it needs") -
 *  every row's line whole, its name cut as in every list; the Store's alone. */
export declare const Rows: ({ things, guided, className, ...r }: ComponentProps<"div"> & {
    things?: boolean;
    guided?: boolean;
}) => import("react").JSX.Element;
export interface ItemProps extends ComponentProps<'div'> {
    icon?: ReactNode;
    name: ReactNode;
    sub?: ReactNode;
    tail?: ReactNode;
    more?: ReactNode;
    on?: boolean;
    faint?: boolean;
    onOpen?: () => void;
    next?: boolean;
}
/** A row: `icon` (a glyph in its box, a logo, an agent's face, a tick while picking, a status `Dot`), `name` (one line: cut short, whole
 *  on hover; a setting's on the phone whole), `sub` (the one line: in a list cut short, whole on hover; a setting's - a switch, a choice, a menu to pick from (not a ⋮) or a field in its `tail`, on the phone an On or Off `Chip setting` too - whole), `tail`
 *  (a status, a button, a switch, a time), `more` (a control shown under the pointer). With `onOpen` the whole row opens; the
 *  controls in it keep their own clicks. `on`: picked or open (the tint). `faint`: set aside or not found (a file that
 *  is gone) - its words in the faint ink and its mark faded, as the sidebar's set-aside row; its controls keep theirs.
 *  `next`: a line that opens a screen of its own (a setting's, as Claude's settings: the owner, 2026-10-31) - the › at
 *  its end, its `tail` a quiet value that gives way first, so the name stands whole. */
export declare function Item({ icon, name, sub, tail, more, on, faint, onOpen, next, className, ...rest }: ItemProps): import("react").JSX.Element;
/** The sidebar's list of rows to pick from. `small`: the sessions, at the small size. `under`: the sessions a session
 *  started, right after its row - a step in, joined to it by a line that runs down from it and turns square into each
 *  row, ending in a solid dot; the way to the open one in the accent, a working one's joint too (the source developer, madavai
 *  2026-11-11, taken unedited on the owner's word of 23 Nov 2026: "sharp square connecting points", then the joint "a dot circle ... solid"). Under a heading it is measured from where the heading's rows stand. */
export declare const List: ({ small, under, className, ...r }: ComponentProps<"div"> & {
    small?: boolean;
    under?: boolean;
}) => import("react").JSX.Element;
export interface LiProps extends ComponentProps<'button'> {
    on?: boolean;
    inert?: boolean;
    quiet?: boolean;
    tile?: boolean;
    icon?: ReactNode;
    tail?: ReactNode;
    aside?: ReactNode;
    menu?: ReactNode;
    menuLabel?: string;
    line?: string;
    toggled?: boolean;
    figures?: ReadonlyArray<ReactNode>;
}
/** A row of the sidebar: `icon`, the words, `tail` (a small value at the right). `quiet`: set aside (an archived chat) -
 *  the faint ink, still pressable. `menu`: the row's own menu, its rows only - the ⋮ at the far right, standing in the
 *  tail's place under the pointer, with the keyboard on the row, or while its menu is open; a right-click opens the
 *  same menu at the pointer, the keyboard's menu key under the ⋮. With a menu, the button's props are the row's press.
 *  `aside`: a second press at the tile's end, the same tile (All chats' count and the chats' filter). `line`: a quiet
 *  line after the name on the same row, the name whole first, the line in the reading font cut in the middle, whole
 *  under the pointer (the Session panel's folder: where it lies). `toggled`: the row is a switch, on or off - the whole
 *  row its one press, the House switch drawn at its end, as a menu's MenuSwitch (the Session panel's Remote Control). */
export declare function Li({ on, inert, quiet, tile, icon, tail, aside, menu, menuLabel, line, toggled, figures, className, children, type, ...rest }: LiProps): import("react").JSX.Element;
/** One answer a question offers: its label, and what it means in a line under it. */
export interface OptionItem {
    label: ReactNode;
    sub?: ReactNode;
}
export interface OptionsProps {
    items: ReadonlyArray<OptionItem>;
    multi?: boolean;
    picked: ReadonlyArray<number>;
    onPick: (i: number) => void;
    other?: {
        value: string;
        onChange: (text: string) => void;
        placeholder?: string;
    };
    label: string;
    disabled?: boolean;
    className?: string;
}
/** A question's answers, as Claude's desktop asks (the owner, 2026-10-15): rule 7's rows in one box - the answer's name
 *  and its line, whole (a choice is read before it is made); several picks a `Tick` in the icon's place, one pick the ✓
 *  at the chosen row's right; then each row's number, as a menu's (rule 8), the digit picking it; last, Other, its own
 *  field in its line's place (a digit there is typed). The arrows walk the rows round at their ends (nextRow). Drawn from the items, as
 *  MenuList is: a page never builds answer rows itself. `disabled`: switched off while its page waits (the owner,
 *  2026-12-22: "Yes") - the box says so and fades whole; no answer is a press, a tab stop or numbered, Other's field is off. */
export declare function Options({ items, multi, picked, onPick, other, label, disabled, className }: OptionsProps): import("react").JSX.Element;
/** A small heading over a group of the sidebar's rows (the Session panel's too). `onFold`: its name is a press that folds
 *  the group and shows it again, as the fold at its end does (`open`: shown; `foldTitle`: what the press says, unless the heading has a tip of its own - a folder's path - which its name keeps).
 *  `section`: a part over its groups (Pinned, Projects), the faint ink. `mark`: a project's state `Dot` or a folder's
 *  glyph before the name, in a glyph's room. */
export declare const Lh: ({ tail, onFold, open, foldTitle, section, mark, className, children, ...r }: ComponentProps<"div"> & {
    tail?: ReactNode;
    onFold?: () => void;
    open?: boolean;
    foldTitle?: string;
    section?: boolean;
    mark?: ReactNode;
}) => import("react").JSX.Element;

// ---- table ----
export interface SidewaysProps extends ComponentProps<'div'> {
    body?: string;
}
/** A section wider than its window (the owner, 2026-10-21: "a scroll always above the table ... aligned with the
 *  section", "any section that requires scrolling"): it scrolls sideways under one bar at its top, as wide as the
 *  section, shown whenever it is needed - not only under the pointer - and kept at the top of the view while the section
 *  is in it. No browser puts its own bar there, so the bar is a strip of its own kept in step with the body both ways;
 *  the body's own bar stays hidden. `body`: the page's class for the part that scrolls (where it places what it holds). */
export declare function Sideways({ body: bodyClass, className, children, ...rest }: SidewaysProps): import("react").JSX.Element;
export interface TableProps extends ComponentProps<'table'> {
    fill?: boolean;
    wrapClassName?: string;
}
export declare function Table({ fill, wrapClassName, className, ...rest }: TableProps): import("react").JSX.Element;
/** A head: `sortable` sorts its column when pressed (from the keyboard too, Enter or Space); `sort` is the column the
 *  table is sorted by, `up` (A to Z, smallest first) or `down`: its name and its arrow after it in the accent, the
 *  accent line under them, the order said to a screen reader (the owner, 16 Nov 2026: "Accept all ★", ADR 0179). */
export declare function Th({ className, sortable, sort, children, onClick, onKeyDown, ...r }: ComponentProps<'th'> & {
    sortable?: boolean;
    sort?: 'up' | 'down';
}): import("react").JSX.Element;
/** A row: `on` the chosen one, `go` pressable, `open` with its drawer below, `drawer` the drawer row itself. A picture in
 *  its cells (`Shot`) opens on the row's own drawer, across the table, the small one kept in its cell; a press on either
 *  makes it small again (the owner, 2026-10-27: "a pressed picture in the Results table opens on its own line under its
 *  row, across the table"). */
export declare function Tr({ className, on, go, open, drawer, children, ...r }: ComponentProps<'tr'> & {
    on?: boolean;
    go?: boolean;
    open?: boolean;
    drawer?: boolean;
}): import("react").JSX.Element;
export declare const Td: ({ className, kind, ...r }: ComponentProps<"td"> & {
    kind?: "num" | "wrap" | "trunc" | "name";
}) => import("react").JSX.Element;

// ---- heading ----
/** The title font, at the title size: a page's name, and Home's greeting (`small`) and headline. `accent` sets one
 *  word of plain words in the accent italic (the greeting's part of day); bare, the last word, as every page's title
 *  (the one line of an agent's or a team's empty session: "Give bird-desk its job."). */
export declare function PageTitle({ className, accent, small, children, ...r }: ComponentProps<'h1'> & {
    accent?: string | true;
    small?: boolean;
}): import("react").JSX.Element;
/** The changing word in Home's headline, accented: typed letter by letter behind a thin blinking caret, held (`hold` ms),
 *  erased letter by letter, then the next. The headline around it (`before`, `after`) is drawn over a hidden copy of
 *  itself for every word, so the block keeps the height of its tallest form and nothing below moves, while the line
 *  itself fits each word as it types, centred, with no gap. It rests whole on its word while
 *  `paused` and when the system asks for less motion. Screen readers skip it: its heading carries one name that does
 *  not change (`aria-label`). */
export declare function Cycle({ words, before, after, paused, hold, type, erase }: {
    words: readonly string[];
    before?: ReactNode;
    after?: ReactNode;
    paused?: boolean;
    hold?: number;
    type?: number;
    erase?: number;
}): import("react").JSX.Element;
/** A number that stands alone, with its unit (a count, a price, a size, a percent, a time in a cell): in the title
 *  font. Never a number inside a sentence, a name or code. */
export declare const Num: ({ tone, big, className, ...r }: ComponentProps<"span"> & {
    tone?: "ok" | "warn" | "bad";
    big?: boolean;
}) => import("react").JSX.Element;
/** Every amount of money written one way (N1, the owner's word 2026-11-10): the credits, then their dollars in brackets -
 *  "620 credits ($12.40)", "1,000 credits ($20)", "1 credit ($0.02)", a range "12 to 40 credits ($0.24 to $0.80)".
 *  From micro-credits as billing sends them (a decimal string, or a bigint), never a float. The same words inside a
 *  sentence, where an amount is not a number standing alone. */
export declare function creditsWords(amount: string | bigint, to?: string | bigint | null): string;
/** An amount of money that stands alone (rule 1's number with its unit, as `Num`), written the one way (`creditsWords`);
 *  `to`, the high end of a range (an estimate). */
export declare const Credits: ({ amount, to, ...r }: Omit<ComponentProps<"span">, "children"> & {
    amount: string | bigint;
    to?: string | bigint | null;
}) => import("react").JSX.Element;
/** What a price is for, as billing names it: `perSeat`, `period` a month or a year (none: once), `minSeats` the fewest
 *  seats a plan takes; `estimate` ("about"); `to` the high end of a range (an estimate too); `currency` US dollars alone. */
export interface PriceOf {
    cents: number | string | bigint;
    to?: number | string | bigint | null;
    estimate?: boolean;
    perSeat?: boolean;
    period?: 'month' | 'year' | null;
    minSeats?: number | null;
    currency?: string;
}
/** Every price in dollars written one way (N3, the owner's word 2026-11-10: "New Price piece"; "Yes, show the estimate";
 *  "Keep dollars"): "$15 a month", "$30 per seat a month", "$40 per seat a month, at least 20 seats", "$120 a year", "$5"; an estimate
 *  "about $0.12", a range "$0.12 to $0.40", under a cent "under $0.01" - never a false $0. Whole dollars stand whole;
 *  any cents, and both ends of a range show two places. From US cents as billing sends them, never a float. The same
 *  words inside a sentence. */
export declare function priceWords({ cents, to, estimate, perSeat, period, minSeats, currency }: PriceOf): string;
/** A price that stands alone (rule 1's number with its unit, as `Num`), written the one way (`priceWords`). */
export declare const Price: ({ cents, to, estimate, perSeat, period, minSeats, currency, ...r }: Omit<ComponentProps<"span">, "children"> & PriceOf) => import("react").JSX.Element;
export interface HeadProps {
    title: ReactNode;
    sub?: ReactNode;
    tail?: ReactNode;
    kicker?: ReactNode;
    small?: boolean;
}
/** The page's head: the title, one line under it, and at the right the page's one main button. `small`: a phone page's -
 *  its title alone, a step over a heading, on its own line under the top row, wrapping between its words. */
export declare function PageHead({ title, sub, tail, small }: HeadProps): import("react").JSX.Element;
/** A section's head: the heading, one line under it, and its controls at the right. */
export declare function SectionHead({ title, sub, tail, kicker }: HeadProps): import("react").JSX.Element;
/** A small label over a group (a block of facts, a set of fields); `accent` says it in the accent. */
export declare const Kicker: ({ className, accent, ...r }: ComponentProps<"div"> & {
    accent?: boolean;
}) => import("react").JSX.Element;
export declare const Honest: ({ className, bad, ok, ...r }: ComponentProps<"p"> & {
    bad?: boolean;
    ok?: boolean;
}) => import("react").JSX.Element;
export declare const Lede: ({ className, ...r }: ComponentProps<"p">) => import("react").JSX.Element;
/** A quiet aside, beside a name: a card's sub, a number read beside a title. */
export declare const Quiet: ({ className, ...r }: ComponentProps<"span">) => import("react").JSX.Element;
export declare const Verdict: ({ className, tone, ...r }: ComponentProps<"span"> & {
    tone?: "ok" | "warn" | "accent";
}) => import("react").JSX.Element;
/** The rank word beside a verdict: "first", in the accent. */
export declare const Rank: ({ className, ...r }: ComponentProps<"span">) => import("react").JSX.Element;
/** The money word beside a verdict: free in the ok green, paid in the warn colour. */
export declare const Cost: ({ className, paid, ...r }: ComponentProps<"span"> & {
    paid?: boolean;
}) => import("react").JSX.Element;
/** The line between two ways to do one thing, its word in the middle ("or": the ways in, then a company's own). */
export declare const Or: ({ children }: {
    children?: ReactNode;
}) => import("react").JSX.Element;

// ---- tabs ----
export interface SegItem<T extends string> {
    id: T;
    label: ReactNode;
    title?: string;
    disabled?: boolean;
}
export interface SegProps<T extends string> {
    items: ReadonlyArray<SegItem<T>>;
    value: T;
    onChange: (id: T) => void;
    label: string;
    className?: string;
}
export declare function Seg<T extends string>({ items, value, onChange, label, className }: SegProps<T>): import("react").JSX.Element;
export interface TabItem {
    id: string;
    label: ReactNode;
    icon?: ReactNode;
    closable?: boolean;
    rename?: string;
    state?: 'busy' | SessionState;
}
/** A session's state, as its mark says it: waiting for your yes or your answer, its last run failed; on a session row,
 *  working (the M breathing in the accent), idle (the M still, faint), its pull request (open, merged, a draft, closed)
 *  and, at the row's end, `needs-you` (the accent caret of Home's headline, standing still). */
export type SessionState = 'permission' | 'question' | 'failed' | 'working' | 'idle' | 'pr-open' | 'pr-merged' | 'pr-draft' | 'pr-closed' | 'needs-you' | 'edited';
/** A session's mark wherever its state is marked - its tab, its Split view title, its sidebar row (the hand and the
 *  question mark only there): one set, named under the pointer (the owner, 2026-10-15). permission: a hand in the warn
 *  colour, it waits for your yes; question: a question mark in the warn colour, it waits for your answer; failed: a
 *  warning sign in the bad colour, its last run failed. */
/** `edited` (the owner, 19 Nov 2026: "Yes, build as advised (Recommended)"): the M still, in the accent - a file the
 *  session changed, on its tab and its tree row, `label` saying which session ("Changed by <name>"). */
export declare function SessionMark({ state, label }: {
    state: SessionState;
    label?: string;
}): import("react").JSX.Element;
export interface TabsProps {
    tabs: ReadonlyArray<TabItem>;
    value: string;
    onPick: (id: string) => void;
    onClose?: (id: string) => void;
    onAdd?: () => void;
    addTitle?: string;
    onFull?: (full: boolean) => void;
    onRename?: (id: string, name: string) => void;
    className?: string;
}
/** How the tabs share `room` (px) at a `floor` (a tab's narrowest: its glyph) for `n` tabs, the Chrome way: names give way
 *  below two floors a tab; at the floor the + pauses (`full`); past it, the window narrowed, the others thin (`over`). */
export declare const fitTabs: (room: number, floor: number, n: number) => {
    icons: boolean;
    full: boolean;
    over: boolean;
};
/** The tab strip under the top bar: open pages sharing the bar (they shrink, never scroll), the one on seated on the
 *  page, a + to open another - paused at the floor ("Close a tab to open another"); `onFull` tells the page. A tab with
 *  `rename` (its name: a session's) and `onRename`: a press on the name of the one in front makes that name typeable in
 *  place, as Claude Code's desktop's title ("Session name") - no second box, the open tab's own edge its field's edge;
 *  its words selected, Enter saves, Escape cancels, leaving it saves; a press on another tab still only brings it in front. */
export declare function Tabs({ tabs, value, onPick, onClose, onAdd, addTitle, onFull, onRename, className }: TabsProps): import("react").JSX.Element;
export interface PageTabsProps<T extends string> {
    items: ReadonlyArray<{
        id: T;
        label: ReactNode;
        icon?: ReactNode;
    }>;
    value: T;
    onChange: (id: T) => void;
    label: string;
    className?: string;
}
/** A page's tabs, under its head: the parts of one page (Models: Configuration, Overview, ...). The tabs that do not fit
 *  its width go behind "More ▾" at the row's end, a menu of their names, the ✓ on the open one; while the open one is
 *  in it, "More" says its name, in the accent (the owner, 16 Nov 2026: "Accept all ★" - a record's drawer, a page
 *  with many tabs). Those it holds stay drawn but hidden, so the row measures them as the window changes; More is drawn
 *  only while it holds some (until it is, the room it will take is guessed as the last tab's). */
export declare function PageTabs<T extends string>({ items, value, onChange, label, className }: PageTabsProps<T>): import("react").JSX.Element;

// ---- menu ----
/** How a page opens a menu from a key of its own (Ctrl+Shift+M): the menu opens with the keyboard on its chosen row. */
export interface MenuOpener {
    open(): void;
}
export interface DropdownProps extends Omit<ComponentProps<'details'>, 'children'> {
    trigger: ReactNode;
    right?: boolean;
    up?: boolean;
    wide?: boolean;
    as?: 'button' | 'dial' | 'icon' | 'row' | 'field' | 'chip' | 'primary';
    label?: string;
    labelledBy?: string;
    disabled?: boolean;
    at?: Spot | null;
    boxed?: boolean;
    accent?: boolean;
    on?: boolean;
    still?: boolean;
    opener?: Ref<MenuOpener>;
    children: ReactNode;
    triggerClassName?: string;
}
/** `title` is the trigger's tip (never shown over the open menu; a dial's or a chip's begins with its whole words, dialTip); `wide` fills its row (the default-model picker); `as`
 *  dresses the trigger as the button (default), the dial (the ask bar's settings), the icon button (the + menu), a row
 *  (the profile at the sidebar's foot), a field (`Select`), a chip (the strip's folder and branch) or the main button's ▾ (`primary`, the ▾ half of a `Split primary`: no words of its own, named by `label`); `up` opens above
 *  it; `boxed` stands an icon trigger on the box (the top bar's ⋮), `accent` in the accent as IconButton's; `on` the chosen look while what it sets is in force (a Filter while a filter is on; a dial's words in the accent: a bare `Select`); `still` keeps an icon trigger's glyph upright while its menu is open (the phone's laptop press: the owner, 2026-10-30, "only fix the laptop button"); `disabled` keeps it shut; `at` stands the open menu at a point instead of under
 *  its trigger (a right-click: Li). In a `Field` with no `label` of its own, the Field's label names it, as a `Select`. */
export declare function Dropdown({ trigger, right, up, wide, as, label, labelledBy, disabled, at, boxed, accent, on, still, opener, title, children, className, triggerClassName, onToggle, ...rest }: DropdownProps): import("react").JSX.Element;
/** The sheet standing in the flow, for the reference page alone (no phone stands there): never a page's piece. */
export declare const SheetStop: ({ title, children }: {
    title: string;
    children: ReactNode;
}) => import("react").JSX.Element;
/** A menu standing at a point with nothing drawn to open it: a right-click, or the keyboard's menu key, on a link in
 *  writing (`Prose` `linkMenu`; the source developer, madavai 2026-11-19, taken unedited on the owner's word of 23 Nov 2026: "a real right-click on the path, as Claude Code does"). Its rows
 *  only, floating at `at` as every menu (`float.ts`); the arrows walk it round its ends, a digit picks its row, Escape,
 *  a press outside or a row closes it, and the keyboard goes back to `back`. `keys`: opened from the keyboard, its first
 *  row takes the keyboard; from the pointer the menu itself does, as a right-click menu does. Not a page's piece. */
export declare function MenuAt({ at, back, keys, onClose, label, children }: {
    at: Spot;
    back?: HTMLElement | null;
    keys?: boolean;
    onClose: () => void;
    label?: string;
    children: ReactNode;
}): import("react").JSX.Element;
/** The row a key moves to among `n` rows from row `at` (-1: none yet), as Claude's menus walk: ↓ to the next and ↑ to
 *  the last, round at both ends - past the last row to the first, before the first to the last; from no row, ↓ to the
 *  first and ↑ to the last; Home and End to the ends. -1 for any other key, or no rows. Pure: every walk of menu rows
 *  goes through it (stepRows, Combo). */
export declare function nextRow(key: string, at: number, n: number): number;
/** ↓ ↑ to the next or last row of one menu, round at its ends, Home and End to its ends (nextRow). Every menu walks this
 *  way, the model list too (picker.tsx: its provider folds are stops, Enter opens one). True when used. */
export declare function stepRows(key: string, scope: Element, at: Element | null, more?: string): boolean;
/** 1 to 9 in an open menu, as Claude's: the digit picks the row that wears it - the nth row the arrows walk, the one
 *  the sheet numbers (menu.css, .at-keys). A row with a side menu opens it, the keyboard on its first row; a switch
 *  turns. True when the key was a digit for this menu. */
export declare function pickRow(key: string, scope: Element): boolean;
export interface MenuItemProps extends ComponentProps<'button'> {
    on?: boolean;
    ticked?: boolean;
    active?: boolean;
    danger?: boolean;
    hint?: ReactNode;
    sub?: ReactNode;
    keep?: boolean;
    tipped?: boolean;
}
/** A row of a menu: its words (`.at-menu-t`: a glyph and the label, on one line, cut short with "…" and whole in the
 *  row's title), a `hint` at the right (a count, a key, a value); `sub` says what the choice means on hover (and to a
 *  screen reader), never a line under it: every row is one line (rule 8). `on`
 *  is the chosen one: the ✓ at the right, and the row the keyboard enters the menu on. `ticked`: a setting that is on
 *  (Show empty groups, an open pane) - the same ✓, a checkbox to a screen reader, never where the keyboard enters. `active` is the row the keyboard is on (the tint). `danger`: a row that
 *  deletes, in the bad colour (Delete). `keep` leaves the menu open after the click (a row that is a setting, not a
 *  pick). `tipped`: the whole stands in a tip beside the row (Suggest), so the row takes no title of its own. */
export declare function MenuItem({ on, ticked, active, danger, hint, sub, keep, tipped, className, type, title, children, ...rest }: MenuItemProps): import("react").JSX.Element;
/** A row that is a switch (a connector, a plugin: on or off): the whole row toggles it, the menu stays open; cut short,
 *  its name and its note (`hint`, which gives way first) whole in its tip, as every row's. */
export declare function MenuSwitch({ on, onChange, label, hint, className, children }: {
    on: boolean;
    onChange: (on: boolean) => void;
    label: string;
    hint?: ReactNode;
    className?: string;
    children: ReactNode;
}): import("react").JSX.Element;
/** A row that opens a menu of its own beside it (Connectors ›): under the pointer - with a moment to cross to it - or on
 *  a click for the keyboard; one side menu at a time; it stays while its search has the keyboard. */
export declare function Submenu({ label, hint, className, children }: {
    label: ReactNode;
    hint?: ReactNode;
    className?: string;
    children: ReactNode;
}): import("react").JSX.Element;
export interface SuggestItem {
    id: string;
    label: ReactNode;
    head?: ReactNode;
    sub?: ReactNode;
    hint?: ReactNode;
    on?: boolean;
    said?: string;
}
/** The list that floats over the ask bar while a / command or an @ path is being typed, as Claude Code's: one line a
 *  row - the name, and at the right only a quiet tag (`hint`) or the ✓ - narrow, about a dozen rows, then it scrolls.
 *  What the lit row means stands in the tip beside it: `head` (the whole of it as typed: /model [id]; the label when
 *  none) over `sub` - and a name cut short stands there whole. The keyboard's row is lit and kept in view; the pointer lights the row it moves over (`onPoint`);
 *  a row is picked by Enter or a press (mousedown, so the box keeps its focus). It stands above the ask bar at its left
 *  edge, or under it when the whole list does not fit above and there is more room below. `at`: the list stands under
 *  that place instead (an element or a point, the Editor's word being typed), its names lined up with it - the list moved
 *  left by its glyph's room - above it with no room below; its owner draws the tip beside the lit row (`describedBy`, its
 *  id), so the list draws none of its own. `code`: the names in the code font (the Editor's); `found`: the letters typed,
 *  each a <b> in the label, in the brightest ink and the rest in the second, as Go to file's (the owner, 4 Dec 2026: "Yes,
 *  build as advised (Recommended)", "Code font (Recommended)"). `id`: the list's, each row's `<id>-<n>`. */
export declare function Suggest({ items, active, onPick, onPoint, label, className, at, code, found, id, describedBy }: {
    items: SuggestItem[];
    active: number;
    onPick: (i: number) => void;
    onPoint?: (i: number) => void;
    label: string;
    className?: string;
    at?: () => Element | Spot | null | undefined;
    code?: boolean;
    found?: boolean;
    id?: string;
    describedBy?: string;
}): import("react").JSX.Element;
export interface MenuListProps<T> {
    items: readonly T[] | null;
    row: (item: T, i: number) => ReactNode;
    find?: (item: T) => string;
    search?: string;
    empty?: ReactNode;
    actions?: ReactNode;
}
/** Every list read from somewhere, in any menu - as Claude's repository picker: about eight rows, then it scrolls; what
 *  it offers to do under a hairline; and once the list is long enough to scroll, a search at its foot that narrows it.
 *  A page never builds a list of menu rows itself (the gate): it hands the items and how one row looks. */
export declare function MenuList<T>({ items, row, find, search, empty, actions }: MenuListProps<T>): import("react").JSX.Element;
export interface SelectOption<V extends string = string> {
    value: V;
    label: ReactNode;
    sub?: ReactNode;
}
export interface SelectProps<V extends string> {
    value: V;
    options: readonly SelectOption<V>[];
    onChange: (value: V) => void;
    label?: string;
    disabled?: boolean;
    className?: string;
    bare?: boolean;
}
/** One choice of a few, in a form. Shut, it stands as a field showing the chosen one; open, it is the one menu - the
 *  same rows, the ✓ on the chosen one, the keyboard's arrows - never the system's own list. In a `Field`, the Field's
 *  label names it. The chosen one cut short stands whole under the pointer (the manners) - measured as it shows, as its
 *  box changes, and again as the pointer comes to it (a font that arrived late widens the words in a box that keeps its
 *  size). `bare`: a setting's pick at a row's end, as Claude's - shut, the chosen one's words in the accent and its ▾,
 *  no box (the phone's Appearance › Font: the owner, 2026-10-31). */
export declare function Select<V extends string>({ value, options, onChange, label, disabled, className, bare }: SelectProps<V>): import("react").JSX.Element;
export interface ComboProps extends Omit<InputProps, 'value' | 'onChange' | 'list'> {
    value: string;
    onChange: (value: string) => void;
    choices: readonly string[];
}
/** A field you type in or pick from (an alias, or a full id): while it has the keyboard, the one menu under it offers
 *  the choices that match what is typed - all of them, the ✓ on its own, once it holds one; ↓ ↑ walk them, Enter or a
 *  press takes one, Escape puts the menu away. Never the system's own list. */
export declare function Combo({ value, onChange, choices, onKeyDown, onFocus, onBlur, ...rest }: ComboProps): import("react").JSX.Element;
/** One press of a stepper: its mark ("A−"), what it does ("Smaller text"), greyed at its end. */
export interface MenuStepPress {
    mark: ReactNode;
    label: string;
    disabled?: boolean;
    onClick: () => void;
}
/** A stepper, one row of a menu (the phone's text size): two presses, each half the row, with the value between them
 *  ("A−  120%  A+"); a press keeps the menu open and a press at its end is greyed. The arrows walk to both presses; they
 *  take no digit, and a screen reader hears the value change. `label` names the row ("Text size"). */
export declare function MenuStep({ label, value, down, up }: {
    label: string;
    value: ReactNode;
    down: MenuStepPress;
    up: MenuStepPress;
}): import("react").JSX.Element;
/** A small heading over a group: one line - a longer one is cut short with the whole under the pointer. Words with a press
 *  after them (a `Help`): the words in a part of their own, cut first, their whole in its tip ("Effort · Medium"), the
 *  press whole after them, as a section's controls stay whole while its words give way. */
export declare const MenuLabel: ({ className, title, children, ...r }: ComponentProps<"div">) => import("react").JSX.Element;

// ---- float ----
/** `beside`: a side menu, right of its row (left when the right has no room); `end`: right edges meet; `fill`: as wide
 *  as the trigger. */
export interface FloatHow {
    side: 'below' | 'above' | 'beside';
    end?: boolean;
    fill?: boolean;
}
export declare const canFloat: (el: Element) => el is HTMLElement;
/** Takes a floating thing down, and every one floating inside it (a side menu in a menu). */
export declare function sink(el: HTMLElement | null | undefined): void;
export interface Box {
    top: number;
    bottom: number;
    left: number;
    right: number;
}
export interface Room {
    vw: number;
    vh: number;
    gap: number;
}
/** One box around a trigger, nearest first: its place on screen, whether it cuts off what overflows it, and whether it
 *  is itself a float up in the top layer. */
export interface Around {
    box: Box;
    clips: boolean;
    floats: boolean;
}
/** The part of the window that the boxes around a trigger leave in sight. A float stands in the top layer, so the
 *  boxes behind it in the page cut off nothing in it: the climb stops at the float the trigger stands in, after
 *  that float's own box (its own scroll still hides a row scrolled out of it). */
export declare function seenThrough(around: readonly Around[], window_: Box): Box;
/** Whether a trigger is in sight: inside the part of the window no box cuts off, and not hidden itself - a row of a
 *  float kept out of sight (the list over an ask bar scrolled away) is out of sight, wherever its box happens to be. */
export declare function inSightOf(a: Box, seen: Box, hidden: boolean): boolean;
/** Which way it opens and how tall it may be: `whole` is its full height. Below (or above, as asked), unless the whole
 *  of it does not fit there and the other side has more room; a side menu has the window's height. */
export declare function sideOf(a: Box, whole: number, r: Room, how: FloatHow): {
    up: boolean;
    room: number;
};
/** Where it stands, once its size is known: against the trigger on its side, inside the window across (and, for a side
 *  menu, down); `lift` raises a side menu so its first row is level with the row that opened it. */
export declare function spotOf(a: Box, size: {
    w: number;
    h: number;
}, r: Room, how: FloatHow, up: boolean, lift?: number): {
    left: number;
    top: number;
};
/** A size token in pixels, as the browser resolves it where `at` stands: a size is so many units of --scale, so script
 *  that needs a number (a placement, the terminal's font size) asks for it here rather than reading the token's text. */
export declare function sizeOf(token: string, at?: Element): number;
/** A point in the window a menu stands at instead of a trigger: where a right-click was; `top`, the top of the line it
 *  stands under (a word being typed), so one that opens above stands over that line, not on it; `in`, the element the
 *  point lies in (the code), so it is out of sight whenever that point is. */
export interface Spot {
    x: number;
    y: number;
    top?: number;
    in?: Element;
}
/** Stands `el` against `anchor` - a trigger, or a point (always in sight) - as the opening comment says. */
export declare function place(el: HTMLElement, anchor: Element | Spot, how: FloatHow): void;
/** While `open`, `ref` floats against `anchor()`: up in the top layer, placed, and placed again when the page scrolls,
 *  the window or either of them changes size, or `again` changes; taken down when `open` ends or it leaves the page. */
export declare function useFloat(ref: RefObject<HTMLElement | null>, open: boolean, anchor: () => Element | Spot | null | undefined, how: FloatHow, again?: unknown): void;
/** The box a floating thing stood against before it floated: its nearest positioned ancestor (the ask bar for the
 *  suggestions). */
export declare function holder(el: Element | null | undefined): Element | null;

// ---- dialog ----
export interface PopProps extends Omit<ComponentProps<'dialog'>, 'title'> {
    open: boolean;
    onClose: () => void;
    title?: ReactNode;
    size?: 's' | 'm' | 'l';
    actions?: ReactNode;
    inline?: boolean;
    tail?: ReactNode;
    count?: ReactNode;
    start?: ReactNode;
    dock?: boolean;
    folded?: boolean;
    behind?: number;
    held?: boolean;
    keys?: boolean;
}
/** `inline` shows the pop in the page's flow (the Foundations page); `dock` docks it (above); otherwise it is modal
 *  while `open`. In the flow it rests as every box does (.at-box); only the modal one floats. Docked, its keys act only
 *  while the keyboard is inside it - it never takes the keyboard on its own: Escape calls `onClose` (an Escape inside
 *  an open menu in it is the menu's alone, rule 8), Ctrl+Enter presses its main button, and with `keys` a digit presses
 *  that button of its foot, unless the keyboard is in a field it types in.
 *  A large one on the computer (the owner, 28 Dec 2026: "go with your recommendation") holds two presses at its head's
 *  end: the first fills the window and brings it back, the second closes it, as the foot's own Close does where a page has
 *  one. Its head and its foot stay, its body alone scrolls; it opens at its own size, the keyboard on what it holds. Escape
 *  goes one step at a time: an open menu in it, then back from filling the window, then the window itself. */
export declare function Pop({ open, onClose, title, size, actions, inline, tail, count, start, dock, folded, behind, held, keys, className, children, onKeyDown, onCancel, ...rest }: PopProps): import("react").JSX.Element;
export interface DrawerProps extends Omit<PopProps, 'size' | 'dock' | 'folded' | 'behind' | 'held' | 'keys' | 'tail' | 'count'> {
    sub?: ReactNode;
    menu?: ReactNode;
    tabs?: ReactNode;
    count?: ReactNode;
}
/** A record opened at the window's right (the owner, 16 Nov 2026: "Accept all ★", ADR 0179 D2 and D4): a `Pop` - the
 *  browser's own focus, Escape and scrim -, standing against the window's right edge at its whole height, `--drawer`
 *  wide, the box corner on its two left corners. Its head: the title, `sub` under it, at its right the ⋮ (`menu`) and the
 *  boxed × that closes it; then `tabs`; then the body, which alone scrolls; `actions` and `start` at its foot as a
 *  Pop's. It fades in as every dialog does; nothing slides. `inline` stands it in the page's flow (the reference). */
export declare function Drawer({ title, sub, menu, tabs, count, onClose, className, children, ...rest }: DrawerProps): import("react").JSX.Element;
/** The page's one message corner (toast.css: at the right, below the page's head and its first section's presses, or at
 *  the foot's right with no top bar, above a floating main button); `inline` stands in the flow (the reference). A
 *  message sent away hands the keyboard back to where it was before it came into the corner. */
export declare function ToastHost({ className, ...r }: ComponentProps<'div'>): import("react").JSX.Element;
export interface ToastProps extends ComponentProps<'div'> {
    tone?: 'ok' | 'bad';
    gone?: boolean;
    onClose: () => void;
    onUndo?: () => void;
}
/** A short word that goes away. A press anywhere on it sends it away (`onClose`): its words are the button, so Tab reaches
 *  it, Enter presses it and a screen reader says it. `onUndo`: one that can be taken back ("Deleted "Fix login".") holds
 *  the word Undo at its end, a `Dial` in the accent (`.at-toast-undo`, which a screen may focus after a delete), a press
 *  of its own; sent away, what it told of still happens. The Toast keeps no time: the screen takes the word away on a
 *  press, on Undo or when its time is up. */
export declare const Toast: ({ tone, gone, onClose, onUndo, className, children, ...r }: ToastProps) => import("react").JSX.Element;

// ---- help ----
export interface HelpProps extends Omit<ComponentProps<'details'>, 'title'> {
    title?: ReactNode;
    right?: boolean;
    terms?: ReadonlyArray<ReadonlyArray<ReactNode>>;
}
export declare function Help({ title, right, terms, className, onToggle, children, ...rest }: HelpProps): import("react").JSX.Element;

// ---- journey ----
export declare const Journey: ({ className, ...r }: ComponentProps<"div">) => import("react").JSX.Element;
export declare function Step({ q, className, children, ...rest }: ComponentProps<'div'> & {
    q: ReactNode;
}): import("react").JSX.Element;
export declare const Arrive: ({ className, live, ...r }: ComponentProps<"div"> & {
    live?: boolean;
}) => import("react").JSX.Element;

// ---- progress ----
export interface BarProps extends ComponentProps<'progress'> {
    tone?: 'ok' | 'warn' | 'bad';
    label: string;
}
/** value/max are content: a bar is never drawn with a style. */
export declare const Bar: ({ tone, label, className, ...r }: BarProps) => import("react").JSX.Element;
export declare const BarLine: ({ className, ...r }: ComponentProps<"div">) => import("react").JSX.Element;
export interface MeterPart {
    share: number;
    name: string;
    muted?: boolean;
}
/** A percent as a bar with its number beside it, both in the tone. `parts`: a whole in parts instead, drawn in order on
 *  the one track (each `share` a percent of the whole, what is left the track), biggest first: the first in the accent,
 *  the next four each a colour of its own (--part-2 to --part-5), every one after them the faint ink ("Other"), a
 *  `muted` one (the buffer) its own quiet grey (--part-muted); each part names itself under the pointer; `lit`, the part a row
 *  under the pointer lights, the others stepping back. */
export declare function Meter({ pct, parts, lit, tone, label, className }: {
    pct: number;
    parts?: ReadonlyArray<MeterPart>;
    lit?: number;
    tone?: 'ok' | 'warn' | 'bad';
    label: string;
    className?: string;
}): import("react").JSX.Element;
/** "Starting", "Thinking", "Pulling qwen3" — words with a breathing dot, only while the thing runs. */
export declare function Live({ className, children, ...rest }: ComponentProps<'span'>): import("react").JSX.Element;
export declare const Spin: ({ className }: {
    className?: string;
}) => import("react").JSX.Element;
/** `n`, the quiet count at its line's end: a plain count is itself the figure (`at-num`); figures of their own (`Num`s,
 *  each in its tone: the lines a fold's edits added and removed) stand in it as they are, never a figure in a figure. */
export interface FoldProps extends ComponentProps<'details'> {
    head: ReactNode;
    n?: ReactNode;
}
export declare function Fold({ head, n, className, children, ...rest }: FoldProps): import("react").JSX.Element;
/** Rendered writing with the words commented on marked (`.at-noted`, the accent edge under them - a commented place):
 *  each quote found in the words as they read, across the tags they cross, its first place only, spaces matched loosely
 *  (a selection's line breaks); a quote not found marks nothing. The writing stays exactly as written: a mark goes
 *  only between whole characters, outside every tag. Pure: the House theme document draws it too. */
export declare function markNotes(html: string, quotes: ReadonlyArray<string>): string;
/** Rendered writing with a "Copy code" press on each code block, as Claude Code's desktop's code blocks have it: the
 *  block in a box of its own (it scrolls inside it, the press stays at its top right), the press an IconButton's look,
 *  shown under the pointer and with the keyboard on it. Pure: the House theme document draws it too. */
export declare function withCopy(html: string): string;
export interface ProseProps extends ComponentProps<'div'> {
    html: string;
    notes?: ReadonlyArray<string>;
    onNote?: (quote: string, text: string) => void;
    noteLabel?: string;
    lift?: boolean;
    shell?: boolean;
    tip?: boolean;
    linkMenu?: (target: EventTarget) => ReactNode;
}
/** Code too long for a line inside words (a message to type, a file's words) lifted onto a block of its own that wraps,
 *  the words around it kept as they were. Pure. */
export declare const liftCode: (html: string) => string;
/** Rendered writing, each code block with its Copy code press (withCopy; a press copies that block's code). `notes`: the words commented on, marked (markNotes). `onNote`: words chosen in it open the comment
 *  box (`Note`) floating at them - Enter adds the comment (the chosen words and what was typed), Escape or a press
 *  elsewhere leaves it; `noteLabel` names the box ("Plan comment"). `lift`: code too long for a line inside its words on a block of its own (liftCode).
 *  `shell`: its code blocks are commands to type, each on the command strip, its $ in the accent (the Engine Walk's In the
 *  terminal); only a page that says so - a block's language never does it, so the Transcript's blocks stay as written.
 *  `linkMenu`: a link's own menu - a right-click on it, or the keyboard's menu key, opens at that spot the rows the page
 *  gives for what was pressed (`MenuAt`); null leaves the browser's own menu (a path in an answer: Claude Code's file menu).
 *  `tip`: words in a tip (the Editor's hover tip) - the tip's own size and ink, code with no box, tint or Copy code. */
export declare function Prose({ html, notes, onNote, noteLabel, lift, shell, tip, linkMenu, className, onMouseUp, onClick, onContextMenu, onPointerDown, ...r }: ProseProps): import("react").JSX.Element;
/** A percent as a ring, the number in its eye; `sm` is the icon-sized ring with no number (the context window). */
export declare function Ring({ pct, tone, label, className, sm }: {
    pct: number;
    tone?: 'ok' | 'warn' | 'bad' | 'accent';
    label: string;
    className?: string;
    sm?: boolean;
}): import("react").JSX.Element;
/** Where a few steps stand: a thin line a step, the ones reached in the accent (the sign-up: the form, its code, done). */
export declare function Steps({ of, at, label }: {
    of: number;
    at: number;
    label: string;
}): import("react").JSX.Element;

// ---- message ----
export interface MsgProps extends ComponentProps<'div'> {
    who: string;
    face?: ReactNode;
    user?: boolean;
    right?: boolean;
    time?: ReactNode;
    tail?: ReactNode;
}
/** One side of the exchange: the person's words at the right in their box (`user`), or Madav's answer at the left.
 *  `who` names it for a screen reader; `tail` shows beside it under the pointer (the person's message carries its
 *  rewind there). A message between agents: `face` (the sender's `Avatar`) stands beside it on its own side - the left,
 *  or the right for a reply (`right`: its box on the accent's tint) - and with `time` its sender's name (`who`) and the time stand in one small line
 *  over what it said (one or more `Said`). An answer's own presses stand on its end line (`End` `tail`). */
export declare function Msg({ who, face, user, right, time, tail, className, children, ...rest }: MsgProps): import("react").JSX.Element;
/** What was said, in its box: the person's words; a message an agent wrote, on either side (plain words kept as written,
 *  or `Prose`). `to`: who an agent's message is for - its tag ("@watcher") leads the words, in the accent, as a phone
 *  shows a mention; the object colours it, never a page. `lit`: the one a press elsewhere brought him to (its line in
 *  the Transcript) - the chosen thing's accent edge, still, and current to a screen reader; a `Pane` that follows
 *  brings it into view. */
export declare const Said: ({ to, lit, className, children, ...r }: ComponentProps<"div"> & {
    to?: string;
    lit?: boolean;
}) => import("react").JSX.Element;
/** Everything the engine did, in order. */
export declare const Work: ({ className, ...r }: ComponentProps<"div">) => import("react").JSX.Element;
/** The end line of an answer: a dot, the word, the model, the numbers and when (the owner, 2026-10-21: "everything moves in the
 *  same line"); `tail`, its own presses at its end (Copy), shown under the pointer and while the keyboard is in them. */
export declare const End: ({ className, tail, children, ...r }: ComponentProps<"div"> & {
    tail?: ReactNode;
}) => import("react").JSX.Element;
export interface ThoughtProps extends ComponentProps<'details'> {
    text: string;
    ms?: number;
}
/** A thought in an answer: how long the model thought (`ms`; "Thought for 5s", "Thought for 1m 5s", with none "Thought
 *  for a moment"), its words opening under it on a press; with no words the same line alone, no ▸, nothing to press. */
export declare function Thought({ text, ms, className, ...rest }: ThoughtProps): import("react").JSX.Element;
export declare const ThoughtLine: ({ className, ...r }: ComponentProps<"span">) => import("react").JSX.Element;

// ---- work ----
export type ToolState = 'run' | 'ask' | 'ok' | 'deny' | 'err';
interface ToolLine extends ComponentProps<'div'> {
    state: ToolState;
    open: boolean;
    glyph: ReactNode;
    verb: ReactNode;
    subject?: ReactNode;
    mono?: boolean;
    onSubject?: () => void;
    subjectTitle?: string;
    status?: ReactNode;
    statusTone?: 'ask' | 'bad';
    body?: ReactNode;
    tail?: ReactNode;
}
/** A line you press (`onToggle` its press), or one that only says (`inert`, no press to give). */
export type ToolProps = ToolLine & ({
    inert?: false;
    onToggle: () => void;
} | {
    inert: true;
    onToggle?: () => void;
});
/** `glyph`: the tool's glyph, or a face (an `Avatar` at its row size) on a team member's line and on a message's line.
 *  With `onSubject` the underlined words (`subject`) are a press of their own, apart from the line's (which opens it in
 *  place); `subjectTitle` says under the pointer what that press opens - the page's words ("See its work"), "Open in the
 *  File pane" when it says none. A line with no `body` opens nothing in place: its press is the page's (a message's line
 *  opens Messages), and a screen reader hears no fold. `tail`: presses of the line's own at its right, beside its state and
 *  outside its press (a running step's Run in background, a `Dial`); the line's tint under the pointer covers them too.
 *  `inert` (the owner, 2026-10-26: on the phone "a line whose only press opens a pane becomes a line that only says"): no
 *  arrow (its room kept, so the glyphs line up), no tint, nothing to press, its words plain and no `tail`; a line with a
 *  `body` keeps its fold. */
export declare function Tool({ state, open, onToggle, glyph, verb, subject, mono, onSubject, subjectTitle, status, statusTone, body, tail, inert, className, ...rest }: ToolProps): import("react").JSX.Element;
/** Code in the code font. `prompt`: a command ("$ npm test"), on its tinted strip wherever it shows - a tool's body, a
 *  card that asks to run it; `out`: what one printed; `bad`: what failed. `inline`: a version of its own, a name or a
 *  path inside a line of words (a model's download name, where a file is saved) - no block, no strip; it takes none
 *  of the others. */
export interface CodeProps extends ComponentProps<'pre'> {
    out?: boolean;
    bad?: boolean;
    prompt?: string;
    inline?: boolean;
}
export declare function Code({ out, bad, prompt, inline, className, children, ...rest }: CodeProps): import("react").JSX.Element;
/** The asked change, side by side in one block: a side with nothing in it (a new file's, a removal's) draws no line. */
export declare function Diff({ before, after }: {
    before: string;
    after: string;
}): import("react").JSX.Element;
export declare function Fields({ items }: {
    items: ReadonlyArray<{
        k: string;
        v: string;
        mono?: boolean;
    }>;
}): import("react").JSX.Element;
export interface PlanItem {
    text: string;
    state: 'todo' | 'now' | 'done';
}
export declare function Plan({ items }: {
    items: ReadonlyArray<PlanItem>;
}): import("react").JSX.Element;
/** Facts: a short list of Facts. In a grid by default (the terms in one column, the values in the next); `row` lays them side by side (term over value); `ruled` one under another with a hairline between. */
export declare const Facts: ({ className, row, ruled, ...r }: ComponentProps<"dl"> & {
    row?: boolean;
    ruled?: boolean;
}) => import("react").JSX.Element;
/** One fact, in any form of Facts: its term and its value. A page never writes the list's own tags. */
export declare const Fact: ({ k, children }: {
    k: ReactNode;
    children: ReactNode;
}) => import("react").JSX.Element;

// ---- range ----
export interface RangeProps extends Omit<ComponentProps<'input'>, 'value' | 'onChange' | 'type'> {
    value: number;
    onChange: (v: number) => void;
    stops: number;
    low?: ReactNode;
    high?: ReactNode;
    caption?: ReactNode;
    grow?: boolean;
}
export declare function Range({ value, onChange, stops, low, high, caption, grow, className, ...rest }: RangeProps): import("react").JSX.Element;

// ---- pager ----
export interface PagerProps {
    page: number;
    size: number;
    total?: number;
    more?: boolean;
    shown?: number;
    sizes?: readonly number[];
    busy?: boolean;
    of: string;
    onPage: (page: number) => void;
    onSize: (size: number) => void;
    className?: string;
}
/** States: on the first page « and ‹ fade, on the last › and »; with one page the count and Rows, no presses (the owner,
 *  17 Nov 2026: "Keep Rows"); while `busy` every press fades; with no `total` it reads "26-50", « kept (faded on the
 *  first page), › pressable while `more`, and » and the "of" are left out. */
export declare function Pager({ page, size, total, more, shown, sizes, busy, of, onPage, onSize, className }: PagerProps): import("react").JSX.Element;

// ---- stat ----
export interface StatProps {
    name: ReactNode;
    figure: ReactNode | null;
    unit?: ReactNode;
    change?: {
        words: ReactNode;
        up: boolean;
        good?: boolean;
    };
    trend?: ReadonlyArray<number | null>;
    notice?: ReactNode;
    failed?: ReactNode;
    onClick?: () => void;
    title?: string;
    className?: string;
}
/** Whether a figure counts up: a plain number, its name and unit (`words`) saying nothing of money. */
export declare const countsUp: (figure: string, words: string) => boolean;
export declare function Stat({ name, figure, unit, change, trend, notice, failed, onClick, title, className }: StatProps): import("react").JSX.Element;

// ---- chart ----
/** `line`: over bars side by side, this series is a line (a target, last year); the bars' figures stand down while it shows. */
export interface ChartSeries {
    name: string;
    values: ReadonlyArray<number | null>;
    line?: boolean;
}
export interface ChartProps {
    kind: 'line' | 'area' | 'bars' | 'stacked' | 'ranked';
    labels: ReadonlyArray<string>;
    series: ReadonlyArray<ChartSeries>;
    label: string;
    of?: string;
    format?: (v: number) => string;
    reading?: boolean;
    failed?: ReactNode;
    empty?: ReactNode;
    spark?: boolean;
    className?: string;
}
/** A round top for the axis and the steps to it, four unless said (each 1, 2, 2.5 or 5 times a power of ten). */
export declare function niceTop(max: number, steps?: number): {
    top: number;
    step: number;
};
/** The axis of bars that say their figures: room for the highest one's over it, four steps or five, whichever stands
 *  closer - so a bar on a round number is never left at half the height. */
export declare function roomyTop(max: number): {
    top: number;
    step: number;
};
export declare function Chart(props: ChartProps): import("react").JSX.Element;
/** A run of points as one smooth curve that passes through each and never past them: between two figures it stays between
 *  them (a monotone cubic - Fritsch and Carlson, 1980), so no hill or dip stands that the figures do not hold. */
export declare function curve(p: ReadonlyArray<readonly [number, number]>): string;

// ---- daterange ----
export type DatePreset = 'today' | '7d' | '30d' | '90d' | 'month' | 'last-month' | 'year';
/** A preset, or two days written YYYY-MM-DD (UTC, both counted). */
export type DateRangeValue = {
    preset: DatePreset;
} | {
    from: string;
    to: string;
};
/** The two days a value stands for (UTC); `now` for a test. */
export declare function spanOf(v: DateRangeValue, now?: Date): {
    from: string;
    to: string;
};
/** A day as written, "2026-11-16", that is a real day. */
export declare const isDay: (s: string) => boolean;
/** The value in words: the preset's, or "1 Nov 2026 to 16 Nov 2026". */
export declare const rangeWords: (v: DateRangeValue) => string;
export interface DateRangeProps {
    value: DateRangeValue;
    onChange: (v: DateRangeValue) => void;
    label?: string;
    disabled?: boolean;
}
export declare function DateRange({ value, onChange, label, disabled }: DateRangeProps): import("react").JSX.Element;

// ---- colour ----
export interface ColourProps {
    value: string;
    onChange: (hex: string) => void;
    label: string;
    onDone?: () => void;
    className?: string;
}
/** `value` any colour; `onChange` on every move, always hex; `onDone` when Enter is pressed in the code (it closes a floating one). */
export declare function Colour({ value, onChange, label, onDone, className }: ColourProps): import("react").JSX.Element;

// ---- shot ----
/** A picture a row opens on its line: its address and its words. */
export interface Seen {
    src: string;
    words: string;
}
/** The row a picture stands in (Tr): the one it holds open on the line under it, and the press that opens or closes it. */
export declare const ShotRow: import("react").Context<{
    open: Seen | null;
    show: (seen: Seen | null) => void;
} | null>;
/** `whole` and `onWhole`: the row's own line holds it open, whole, and a press there makes it small again (Tr alone). */
export declare function Shot({ src, words, large, className, whole: held, onWhole }: {
    src: string;
    words: string;
    large?: boolean;
    className?: string;
    whole?: boolean;
    onWhole?: (whole: boolean) => void;
}): import("react").JSX.Element;
/** A code to scan (N4, the owner's word 2026-11-10: "New QR piece"): `value` (two-step sign-in's otpauth address) drawn as
 *  a QR code by uqr (MIT, Nayuki's encoder; nothing leaves the page), error correction M, the four-module quiet zone the
 *  standard asks for inside its box; with no `value`, `src`, the service's own picture of it. Always dark on light, as
 *  every camera expects: it wears the light face's panel and ink in either face (`data-theme`, base.css's wrapper), at a
 *  picture's small size; not a press. `label` says what it is to a screen reader and under the pointer; the key it holds
 *  stays in words beside it (the page's `Code` and Copy). */
export declare function QrCode({ value, src, label, className }: {
    value?: string | null;
    src?: string | null;
    label: string;
    className?: string;
}): import("react").JSX.Element;

// ---- stage ----
export interface StageMark {
    label: string;
    x: number;
    y: number;
    w: number;
    h: number;
}
export interface StageProps {
    label: string;
    w: number;
    h: number;
    zoom?: number;
    held?: StageMark;
    guides?: ReadonlyArray<{
        x: number;
    } | {
        y: number;
    }>;
    children: ReactNode;
}
/** `zoom` in percent; none fits the page in the ground whole. `held`: the chosen thing, in a frame with eight square handles,
 *  drawings all; its `label` says which it is to a screen reader. Every mark keeps its thickness at every zoom. On a phone the
 *  page alone is drawn. */
export declare function Stage({ label, w, h, zoom, held, guides, children }: StageProps): import("react").JSX.Element;

// ---- datagrid ----
/** `sort` and `filtering` are the marks of what the page did; `menu` holds the rows of the menu behind its ▾ (none, no ▾);
 *  `readOnly`: its cells only show, in the second ink. */
export interface GridColumn {
    id: string;
    name: string;
    width?: 's' | 'm' | 'l';
    num?: boolean;
    sort?: 'up' | 'down';
    filtering?: boolean;
    readOnly?: boolean;
    menu?: ReactNode;
}
/** The chosen cells, counted from 0 over the whole sheet: one cell, or a range from its first to its last; `at` is the cell in
 *  it that stays plain, the first one unless said. */
export interface GridChosen {
    r0: number;
    c0: number;
    r1?: number;
    c1?: number;
    at?: {
        r: number;
        c: number;
    };
}
export interface DataGridProps {
    label: string;
    columns: ReadonlyArray<GridColumn>;
    rows: ReadonlyArray<ReadonlyArray<string>>;
    first?: number;
    chosen?: GridChosen;
    typed?: string;
    says?: string;
    foot?: ReactNode;
    empty?: string;
}
/** `rows`: the values to draw, a row an array, the first of them numbered `first`. `typed`: what stands in the chosen cell while
 *  it is typed in - the sheet's edge in the accent, no corner. The foot names what is chosen ("D3:E6"), then `says` in the page's
 *  words, and at its end `foot`. `empty` is said when there are no rows. A table of records to read is `Table`. */
export declare function DataGrid({ label, columns, rows, first, chosen, typed, says, foot, empty }: DataGridProps): import("react").JSX.Element;

// ---- welcome ----
/** `top`: a line at the sign-in side's top right (New to Madav? and its press); `foot`: the page's foot (the terms, the ©). */
export declare function Welcome({ title, line, top, foot, children, className }: {
    title?: ReactNode;
    line?: ReactNode;
    top?: ReactNode;
    foot?: ReactNode;
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
/** Google's, GitHub's or Microsoft's own mark, at a glyph's size before its words on a button; GitHub's in the ink. */
export declare function WayMark({ of }: {
    of: WayMarkId;
}): import("react").JSX.Element;

// ---- writer ----
export interface WriterProps {
    markdown: string;
    onChange?: (markdown: string) => void;
    label: string;
    readOnly?: boolean;
    className?: string;
}
/** `onChange` gets the whole text as Markdown when typing pauses and when the keyboard leaves; `readOnly` reads only. */
export declare function Writer({ markdown, onChange, label, readOnly, className }: WriterProps): import("react").JSX.Element;

// ---- pane ----
export interface PaneProps extends Omit<ComponentProps<'section'>, 'title'> {
    name?: ReactNode;
    tabs?: ReactNode;
    tabsEnd?: ReactNode;
    tail?: ReactNode;
    fill?: boolean;
    on?: boolean;
    follow?: boolean;
    onBack?: () => void;
    backTitle?: string;
    roundBack?: boolean;
    pin?: ReactNode;
    status?: ReactNode;
    statusTail?: ReactNode;
    mini?: boolean;
    floats?: Corner;
    onGrip?: (e: PointerEvent<HTMLDivElement>) => void;
    moves?: (e: PointerEvent<HTMLElement>) => void;
    carried?: boolean;
    face?: boolean;
    full?: boolean;
    tall?: number | null;
}
export type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
/** `onBack` (the owner, 2026-10-20: "Like Claude Code", "back returns to the list"): a view a press opened in place of
 *  the pane's list (a workflow's, in Background tasks) - a plain back press at the head's start, as Claude Code's
 *  desktop's pane head has it, `backTitle` its words.
 *  `follow` (the owner, 2026-10-11: "Yes, like a phone"): the body opens at its end, the newest, and stays there as more
 *  arrives - unless the person has scrolled up to read older ones, which nothing pulls away from; back at the end (within
 *  a list row of it), it follows again; turned off (the next tab in the same body), the body is back at its top. What
 *  a press elsewhere brought him to (`aria-current` inside it: a lit `Said`) is brought to the middle of the body once,
 *  in place of the end - or, taller than the body, its top a list row down, so the head over it shows. */
/** `roundBack` (the owner, 2026-10-28: "One standard everywhere"): on the phone the back press is the round ‹ every page
 *  reached from another wears. `pin` (the owner, 2026-10-28: "Add a little more space ... so that it doesn't appear the
 *  top bar is touching"): a line that stays at the body's top while it scrolls, a small step under the head, on the
 *  pane's own ground, so nothing scrolling shows between them. */
/** `status` (the owner, 19 Nov 2026: "Yes, build it as advised (Recommended)"): a line under the body at the list row's
 *  height, a hairline over it, at the small size in the second ink - its words giving way first, cut with "…" and whole
 *  on hover, its presses (`statusTail`, `Dial`s at the line's height) held whole at its end, going under the words only
 *  when even they do not fit. The web's own: the iPhone app's `foot` is what stays under a session. */
/** `tabs` that do not fit (the owner, 19 Nov 2026: "Scroll sideways (Recommended)", then "Shrink first, + pinned
 *  (Recommended)"): they first shrink, their words giving way with "…" - a tab with its × down to its glyph and its ×,
 *  any other to its glyph alone, never a word cut mid-letter - and only then scroll sideways, under the wheel and under
 *  the arrows (Left and Right, Home and End move between them), the bar showing only under the pointer, the open one
 *  brought into view when it changes; `tabsEnd` (the +) stays put at their end, outside the scroll, so it never moves under the pointer. */
/** `mini` (the source developer, madavai 2026-11-14, Claude Code's Minimize; taken unedited on the owner's word of 23 Nov 2026): a pane kept in view at a short pane's height - at the Session
 *  panel's foot (`SidePanel` `foot`), or, the panel hidden, floating in a corner of the Transcript (`floats`), its inner
 *  corner the page's resize (`onGrip`); minimised, a bar of controls (`PaneBar`) is not drawn. `moves`: dragged by its
 *  head, faded while `carried`. `face`: a widget's frame, as tall as it asks (`tall`) between a short pane and a tall one; with `full` (the owner,
 *  2026-12-12: "Go with recommendations") a frame that fills its place instead - a product's page - on the same ground. */
export declare function Pane({ name, tabs, tabsEnd, tail, fill, on, follow, onBack, backTitle, roundBack, pin, status, statusTail, mini, floats, onGrip, moves, carried, face, full, tall, className, children, onPointerDown, ...rest }: PaneProps): import("react").JSX.Element;
export interface PaneTabProps extends ComponentProps<'button'> {
    on?: boolean;
    onClose?: () => void;
    closeTitle?: string;
    dirty?: boolean;
    edited?: string;
}
export declare function PaneTab({ on, onClose, closeTitle, dirty, edited, className, type, title, children, onAuxClick, ...rest }: PaneTabProps): import("react").JSX.Element;
/** A row of controls over a `fill` body (the Browser's), standing at the inset the body has when it is not filled. */
export declare const PaneBar: ({ className, ...r }: ComponentProps<"div">) => import("react").JSX.Element;
/** The quiet word in a pane with nothing to show yet. */
export declare const PaneEmpty: ({ className, ...r }: ComponentProps<"p">) => import("react").JSX.Element;
/** The handle between two columns, or (`across`) between two panes one over the other; the page owns the drag. */
export declare function Gutter({ on, across, className, ...rest }: ComponentProps<'div'> & {
    on?: boolean;
    across?: boolean;
}): import("react").JSX.Element;
export interface Crumb {
    name: string;
    menu?: ReactNode;
    label?: string;
}
/** Where a file stands (the owner, 19 Nov 2026: "Yes, build it as advised (Recommended)", then "Plainer folder
 *  crumbs"): its folders' names then the file's, in the reading font (names, never a path: rule 1), a chevron between and
 *  no ▾; a folder with a `menu` is a press that opens what it holds (rule 8), its words `label`. The folders give way first, the file's name last; the whole `path` under the
 *  pointer on the file's own name, never over a folder's open menu. */
export declare function Crumbs({ items, path, className }: {
    items: ReadonlyArray<Crumb>;
    path: string;
    className?: string;
}): import("react").JSX.Element;

// ---- tree ----
/** The arrows walk the tree (the owner, 19 Nov 2026: "Yes, build it as advised (Recommended)"): Up and Down, Home and End
 *  move between rows; Right opens a shut folder, else goes to its first row; Left shuts an open folder, else goes to the
 *  folder it stands in. Enter and Space press the row; F2 names it again (TreeRow `onRename`). */
export declare function Tree({ className, onKeyDown, ...r }: ComponentProps<'div'>): import("react").JSX.Element;
export interface TreeRowProps extends Omit<ComponentProps<'button'>, 'name'> {
    depth: number;
    folder?: boolean;
    open?: boolean;
    on?: boolean;
    name: string;
    n?: ReactNode;
    menu?: ReactNode;
    menuLabel?: string;
    onRename?: (name: string | null) => void;
    renaming?: boolean;
    edited?: string;
    git?: Git;
}
/** Where a file stands against the last commit (the owner, 19 Nov 2026: "Yes, build as advised (Recommended)", "changed"
 *  in the warn colour, not blue): new, changed, deleted - or a folder holding any of them (`within`, the faint dot). */
export type Git = 'new' | 'changed' | 'deleted' | 'within';
export declare const GIT_TONE: {
    readonly new: "ok";
    readonly changed: "warn";
    readonly deleted: "bad";
    readonly within: "off";
};
/** `title`: what the row says under the pointer (a file's path); with none, its name cut short says its whole.
 *  `onRename`: F2 (or `renaming`) makes its name typeable in place, as a session's tab is renamed - its words selected,
 *  Enter saving, Escape leaving it as it was, leaving the field saving. */
/** `edited` and `git` are told apart: the session's own changes the M in the accent, git's a dot in a meaning's colour; a
 *  deleted file stays in its folder as a faint row, as a file not found is. */
export declare function TreeRow({ depth, folder, open, on, name, n, menu, menuLabel, onRename, renaming, edited, git, className, type, title, onKeyDown, ...rest }: TreeRowProps): import("react").JSX.Element;
/** A language server's problem under its file (TreeHit `problem`; the owner, 29 Nov 2026: "Approve as advised
 *  (Recommended)"): its severity's glyph, named - an error `CircleX` bad, a warning `BadgeAlert` warn, information `Info`
 *  and a hint `Lightbulb` muted -, the message's first line in the reading font, where it comes from (`from`, its source
 *  and code) quiet after it and its place (`at`, "Line 12, column 4") quiet at its end; narrow, the message gives way
 *  first, then `from`, `at` whole; `tip` the whole of it; the whole line a press. */
export interface TreeProblem {
    severity: 1 | 2 | 3 | 4;
    message: string;
    from: string;
    at: string;
    tip: string;
}
export declare const PROBLEM_MARK: {
    readonly 1: readonly [import("lucide-react").LucideIcon, "bad", "Error"];
    readonly 2: readonly [import("lucide-react").LucideIcon, "warn", "Warning"];
    readonly 3: readonly [import("lucide-react").LucideIcon, "muted", "Information"];
    readonly 4: readonly [import("lucide-react").LucideIcon, "muted", "Hint"];
};
type Found = {
    text: string;
    from: number;
    to: number;
    line: number;
    replace?: string;
    onLeave?: () => void;
    problem?: undefined;
};
type Problem = {
    problem: TreeProblem;
    text?: undefined;
    from?: undefined;
    to?: undefined;
    line?: undefined;
    replace?: undefined;
    onLeave?: undefined;
};
export type TreeHitProps = Omit<ComponentProps<'button'>, 'children'> & {
    depth?: number;
    on?: boolean;
} & (Found | Problem);
/** One line a search found, under its file's row: the line in the code font in the second ink, the found words in the
 *  brightest (as All Sessions' search marks its finds), the words before them cut from their start so the find stays in
 *  view; its number under the pointer. `replace` (the owner, 19 Nov 2026: "Yes, build as advised (Recommended)"): the
 *  change shown before it is made - the found words on the bad tint, the new words after them on the ok tint, as the
 *  Diff pane shows a change; `onLeave` its × under the pointer (always to a finger), "Leave this line as it is". */
export declare function TreeHit({ depth, text, from, to, line, on, replace, onLeave, problem, className, type, ...rest }: TreeHitProps): import("react").JSX.Element;

// ---- editor ----
export { EditorTip, HOVER_GRACE, HOVER_WAIT, problemsOn, type EditorMenu, type EditorPlace } from './editor-hover';
export { KIND_GLYPH, kindOf, narrow, rowsOf, signOf, type EditorCompleteAt, type EditorCompletion, type EditorCompletions, type EditorEdit, type EditorResolved } from './editor-complete';
/** CodeMirror's own parts editor.css dresses, by their names: the sheet dresses no other (test/ui-shape.test.mjs). */
export declare const CM_PARTS: readonly ["cm-editor", "cm-focused", "cm-scroller", "cm-content", "cm-line", "cm-gutters", "cm-gutter", "cm-lineNumbers", "cm-gutterElement", "cm-activeLine", "cm-activeLineGutter", "cm-selectionLayer", "cm-selectionBackground", "cm-cursor", "cm-dropCursor", "cm-matchingBracket", "cm-nonmatchingBracket", "cm-searchMatch", "cm-searchMatch-selected", "cm-selectionMatch", "cm-foldPlaceholder", "cm-foldGutter", "cm-panels", "cm-panels-top"];
/** The session's changes in the gutter (the owner, 19 Nov 2026: "Yes, build as advised (Recommended)"): lines from `from`
 *  to `to` (1-based) it changed or added, or `removed` where lines it took out stood; `by` names it ("Changed by <by>"). */
export interface EditorMark {
    from: number;
    to?: number;
    removed?: boolean;
}
/** A language server's problem, 0-based as it says (the owner, 29 Nov 2026: "Wavy, Problems before Diff (Recommended)"):
 *  an error (1) a wavy underline in the bad colour, a warning (2) in the warn colour - the browser's own wavy line -,
 *  information (3) and a hint (4) not drawn (the Problems tab lists them). No gutter mark, no CodeMirror tip or linter.
 *  Where `hover` is given its words stand in the hover tip, every severity, as TreeHit `problem` draws one - `message`
 *  (`tip` when none) and `from`, its source and code ("ts(2554)"), quiet after it; else `tip` is the browser's own tip. */
export interface EditorProblem {
    line: number;
    col: number;
    endLine: number;
    endCol: number;
    severity: 1 | 2 | 3 | 4;
    tip: string;
    message?: string;
    from?: string;
}
export interface ProblemMark {
    from: number;
    to: number;
    tone: 'bad' | 'warn';
    tip: string;
}
/** Each line's underlines (0-based, by column), none overlapping: where problems meet, the worse tone and every tip, the
 *  worst first. A zero-length range underlines the character it stands before, or the line's last at its end. */
export declare function problemMarks(count: number, text: (line: number) => string, problems: ReadonlyArray<EditorProblem>): Map<number, ProblemMark[]>;
/** The one change that turns `now` (the doc, as CodeMirror holds it) into `next` (the value from outside): the part
 *  between their common start and their common end, so what stands around it - a cursor, a selection, a fold - stays
 *  where it is (the same file open in two editors, ADR 0245); null when they are the same. CodeMirror reads `\r\n`, a
 *  lone `\r` and `\n` each as one line break and holds `\n` alone, so `next` is compared with its breaks as the doc
 *  holds them: a CRLF file read in equals its doc, and no change ends between a `\r` and its `\n`. */
export declare function changeOf(now: string, value: string): {
    from: number;
    to: number;
    insert: string;
} | null;
/** A change the session waits to make to the file (`proposal`): the file as it stands, and as the change would leave it.
 *  Either may hold `\r\n` or a lone `\r`; both are read with CodeMirror's breaks (changeOf). */
export interface EditorProposal {
    before: string;
    after: string;
}
/** One line of a proposal, in order: kept (`same`), added (`add`) or taken out (`del`), and its number - in the file as
 *  the change would leave it for a kept or an added line, in the file as it stands for a line taken out. */
export interface ProposalLine {
    kind: 'same' | 'add' | 'del';
    text: string;
    line: number;
}
/** Past this many lines a side of the part that differs, the part is drawn as all taken out, then all added (the table
 *  of a longest common run grows as their product); the lines the same at the start and the end are never in it. */
export declare const PROPOSAL_CAP = 1500;
/** The proposal line by line: the lines the same at the start and the end, and between them a longest common run, each
 *  line not in it taken out (before) or added (after), a line taken out before the line that replaces it, as git does. */
export declare function proposalLines(before: string, after: string): ProposalLine[];
/** The text the Editor holds while a proposal shows: every line of it, those taken out where they stood. */
export declare const proposalText: (lines: ReadonlyArray<ProposalLine>) => string;
/** The file as it stands, from a proposal's lines: the kept ones and those taken out. */
export declare const proposalBefore: (lines: ReadonlyArray<ProposalLine>) => string;
/** The proposal put in and taken out line by line (`to`: from proposalBefore to proposalText; `back` the other way), so a
 *  cursor and a selection on the file's own lines stay on them both ways - the added lines alone go in and come out. */
export declare function proposalSwap(lines: ReadonlyArray<ProposalLine>): {
    to: ChangeSet;
    back: ChangeSet;
};
/** Read only: by the page's word, or while a proposal shows. */
export declare const readOnlyOf: (readOnly: boolean | undefined, proposal: ReadonlyArray<ProposalLine> | null | undefined) => boolean;
/** A proposal's own parts, for the text proposalText makes of it (read only meanwhile, readOnlyOf): an added line and its gutter on the ok tint,
 *  a line taken out on the bad tint, its sign by the code; its number its own (ProposalLine `line`). */
export declare function proposalParts(lines: ReadonlyArray<ProposalLine>): {
    numbers: import("@codemirror/state").Extension;
    view: import("@codemirror/state").Extension[];
};
/** The inline box a page opens at the selection: the `Note`, its name (`label`), placeholder (the name's when none) and
 *  main press (`action`) the page's; Enter or the press sends what was typed (`onSend`; nothing typed closes it), Escape
 *  or a press outside closes it (`onClose`). The page ends `ask` in both; the keyboard goes back to the code, the
 *  selection as it was. */
export interface EditorAsk {
    label: string;
    placeholder?: string;
    action: string;
    onSend: (text: string) => void;
    onClose: () => void;
}
/** The line the box stands over: the main selection's first line; nothing selected, the cursor's. */
export declare const askLineOf: (s: EditorState) => number;
/** The box gone, the keyboard back in the code - unless a press outside gave it to something else (`active`, the page's
 *  focus now). Only focus: the selection stays as it was. */
export declare function giveBack(code: {
    focus: () => void;
} | null, active: Element | null, body: Element | null): boolean;
/** Where the cursor stands: its line and column, how much is selected and by how many cursors, the main selection's lines and words. */
export interface EditorAt {
    line: number;
    column: number;
    selected: number;
    cursors: number;
    from: number;
    to: number;
    words: string;
}
/** What a page asks of the editor: open find (and replace), go to a line (none: the go-to-line bar), take the keyboard;
 *  show the hover tip at the cursor (asked again while it stands, the tip takes the keyboard), go to the definition of
 *  the word at the cursor (F12). */
export interface EditorHandle {
    find: (replace?: boolean) => void;
    goTo: (line?: number, column?: number) => void;
    focus: () => void;
    hover: () => void;
    definition: () => void;
    complete: () => void;
}
export interface EditorProps {
    value: string;
    onChange?: (text: string) => void;
    readOnly?: boolean;
    label: string;
    language?: string;
    onCursor?: (at: EditorAt) => void;
    onSave?: () => void;
    handle?: Ref<EditorHandle>;
    className?: string;
    marks?: ReadonlyArray<EditorMark>;
    marksBy?: string;
    proposal?: EditorProposal | null;
    ask?: EditorAsk | null;
    problems?: ReadonlyArray<EditorProblem>;
    hover?: (at: EditorPlace) => Promise<string | null>;
    onDefinition?: (at: EditorPlace) => Promise<EditorMenu | null>;
    links?: boolean;
    complete?: (at: EditorCompleteAt) => Promise<EditorCompletions | null>;
    resolve?: (id: string) => Promise<EditorResolved | null>;
    triggers?: string[];
}
export declare function Editor({ value, onChange, readOnly, label, language, onCursor, onSave, handle, className, marks, marksBy, proposal, ask: box, problems, hover, onDefinition, links, complete, resolve, triggers }: EditorProps): import("react").JSX.Element;

// ---- diffview ----
export interface NoteProps {
    value: string;
    onChange?: (text: string) => void;
    onAdd?: () => void;
    onRemove?: () => void;
    onCancel?: () => void;
    placeholder?: string;
    label?: string;
    action?: string;
    said?: boolean;
    className?: string;
}
/** A comment: its box of words, Enter adding it (Shift+Enter a new line) and Escape leaving it, Remove when it was kept
 *  before (`onRemove`), the main press Add comment unless the page gives its words (`action`); `said`: one kept, shown as words. */
export declare function Note({ value, onChange, onAdd, onRemove, onCancel, placeholder, label, action, said, className }: NoteProps): import("react").JSX.Element;
/** With `onNote` every line is a press that opens its comment box (the Diff pane); without it the diff is only read - a
 *  step's change in the Transcript, its numbers and the lines around it, nothing pressed. */
export interface DiffViewProps {
    lines: DiffLine[];
    notes?: Record<string, string>;
    onNote?: (key: string, text: string | null) => void;
}
export declare function DiffView({ lines, notes, onNote }: DiffViewProps): import("react").JSX.Element;

// ---- cx ----
/** Joins class names, dropping the falsy ones. */
export declare const cx: (...parts: Array<string | false | null | undefined>) => string;
/** The words in what an object holds, glyphs left out: the whole of a line that may be cut short, for its title (the
 *  manners: text cut short shows whole on hover). Undefined when it holds no words. */
export declare const wordsOf: (n: ReactNode) => string | undefined;

// ---- filepicker ----
/** A file the window holds: its path (what a pick hands back), its name and the folder it stands in. */
export interface FilePick {
    path: string;
    name: string;
    folder: string;
}
/** A command the window can run now: its id (what a pick hands back), its name, its glyph and its key's words (`note`: "Cmd+S"; none for a command with no key). */
export interface CommandPick {
    id: string;
    name: string;
    glyph: Glyph;
    note?: string;
}
interface PickerBase {
    recent?: ReadonlyArray<string>;
    onClose: () => void;
    inline?: boolean;
    label?: string;
}
/** Go to file (`files`, `onOpen` the path picked), or its commands mode (`commands`, `onRun` the id picked); `recent`
 *  the paths or the ids that come first while nothing is typed; `label` its name and its search's placeholder. */
export type FilePickerProps = PickerBase & ({
    files: ReadonlyArray<FilePick>;
    onOpen: (path: string) => void;
    commands?: undefined;
    onRun?: undefined;
} | {
    commands: ReadonlyArray<CommandPick>;
    onRun: (id: string) => void;
    files?: undefined;
    onOpen?: undefined;
});
/** Where the letters of `q` stand in `s`, in order (none when they do not all appear): the letters a row marks. */
export declare function lettersIn(s: string, q: string): number[] | null;
/** The files a search keeps, best first (findIn): by name, then by path. */
export declare function findFiles(files: ReadonlyArray<FilePick>, q: string, recent?: ReadonlyArray<string>): FilePick[];
/** The commands a search keeps, best first, as the files are kept - by their names alone; the recent ids first while nothing is typed. */
export declare function findCommands(commands: ReadonlyArray<CommandPick>, q: string, recent?: ReadonlyArray<string>): CommandPick[];
export declare function FilePicker(props: FilePickerProps): import("react").JSX.Element;

// ---- picker ----
/** How a model on Madav's cloud is paid for this person (the web, a cloud session's tab): their own key, their team's
 *  key, or Madav credits. */
export type PickerPays = 'key' | 'team' | 'credits';
/** The two ways a model that may be paid either way can take (the owner, 2026-11-16: "Let them pick in the model menu"). */
export type PickerPay = 'key' | 'credits';
export interface PickerModel {
    id: string;
    name: string;
    provider: {
        id: string;
        name: string;
        local: boolean;
    };
    free: boolean | null;
    talents: {
        tools: boolean;
        coding: boolean;
        reasoning: boolean;
        vision: boolean;
    };
    fast: boolean;
    warm?: boolean;
    pays?: PickerPays;
    either?: 'key' | 'team';
}
/** What Auto picked for this task and why (ADR 0100's pick, as the page reads it): the model's name, the effort in its
 *  words, the estimated cost - in micro-credits on Madav's credits (`amount`, `to` its high end), or on a person's own
 *  account its list price in US cents (`cents`, `to`: "about $0.12"; the owner, 2026-11-10: "Yes, show the estimate") -
 *  up to three reasons, two alternatives. */
export interface PickerAuto {
    model: string;
    effort?: string | null;
    cost?: {
        amount: string;
        to?: string | null;
    } | {
        cents: string | number;
        to?: string | number | null;
    } | null;
    why?: readonly string[];
    alternatives?: ReadonlyArray<{
        name: string;
        why: string;
    }>;
}
export interface ModelPickerProps {
    models: PickerModel[];
    value: string;
    onChange: (id: string) => void;
    auto?: PickerAuto | boolean;
    none?: string;
    trigger?: ReactNode;
    wide?: boolean;
    dial?: boolean;
    label?: string;
    className?: string;
    triggerClassName?: string;
    help?: ReactNode;
    opener?: Ref<MenuOpener>;
    inline?: boolean;
    cloud?: boolean;
    payNote?: string;
    onPay?: (pay: PickerPay, id: string) => void;
    menus?: boolean;
}
export declare function ModelPicker({ models, value, onChange, auto, none, trigger, wide, dial, label: given, className, triggerClassName, help, opener, inline, payNote, onPay, menus, cloud }: ModelPickerProps): import("react").JSX.Element;

// ---- frame ----
export interface SidebarProps extends ComponentProps<'nav'> {
    head?: ReactNode;
    foot?: ReactNode;
    scroll?: ReactNode;
    onHide?: () => void;
    onLogo?: () => void;
    over?: () => void;
}
/** `onHide`: the round ‹ on the sidebar's right edge, on the top bar's line (it goes with the sidebar when folded).
 *  `scroll`: the one part that scrolls (the chats); what stands above it (`children`) stays put.
 *  `over` (the phone, the owner 2026-10-28: "I need a similar feature like Claude, where I'm able to see the sidebar"): the
 *  sidebar stands over the page flush with the screen's left edge, its full height (the owner, 2026-10-31: "can the sidebar
 *  touch the left of the screen"), on the canvas with a hairline at its right, on the scrim, a finger's reach of the page
 *  beside it - floating, so it casts the floating shadow, its profile's name in its rows' type, its New session floating at its foot's centre (the owner, 2026-10-28); a
 *  press on the page beside it, Escape, or its own round ‹ at the end of its head (the computer's ‹, "like in the
 *  application") closes it (`over`); on a phone page `SidebarOpen`, the same round arrow turned, opens it. */
export declare function Sidebar({ head, foot, scroll, onHide, onLogo, over, className, children, ...rest }: SidebarProps): import("react").JSX.Element;
/** On a phone page, at its top left: the round arrow that shows the sidebar over the page - the sidebar's own ‹ turned
 *  (the owner, 2026-10-28: "use a circle with an arrow, like in the application"); never the M, which stands in the middle. */
export declare const SidebarOpen: ({ onOpen }: {
    onOpen: () => void;
}) => import("react").JSX.Element;
/** On a phone page reached from another (an agent's, a team's or a routine's details, the first screen from Put to work,
 *  a session): the round ‹ back, the sidebar's own arrow (the owner, 2026-10-28: "One standard everywhere"). `title`
 *  says where it goes ("Back to your agents"). The four round arrows wear one look: a quarter bigger, a heavier line, the
 *  circle's edge in the accent ("Phone and computer alike"). */
export declare const PageBack: ({ title, onBack }: {
    title: string;
    onBack: () => void;
}) => import("react").JSX.Element;
/** A phone page's top row (the owner, 2026-10-28: "Move filters and search to the top, in the same row as the hide and
 *  close icons"): at its left `start` - `SidebarOpen` on a top page, `PageBack` on one reached from another -, at its
 *  right `end`, the page's `Views` (Filter, Search, Sort); it stays put while the page scrolls, on its own ground. The search,
 *  opened, takes the whole row until it closes. */
export declare function PageBar({ start, end, className }: {
    start: ReactNode;
    end?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export interface SidePanelProps extends ComponentProps<'aside'> {
    head?: ReactNode;
    scroll?: ReactNode;
    foot?: ReactNode;
}
/** The Session panel's frame: the sidebar's mirror at the window's right, under the top bar, in the same sheet. Its
 *  first row (`head`, its buttons at its end) stays put while its sections (`scroll`, each a `SideBox`) scroll. No
 *  round › of its own (the owner, 2026-10-23): its glyph on the top bar, beside the sun or moon, opens and closes it.
 *  `foot`: a minimised pane under its sections, staying put while they scroll (the source developer, madavai 2026-11-14; taken unedited on the owner's word of 23 Nov 2026). */
export declare function SidePanel({ head, scroll, foot, className, children, ...rest }: SidePanelProps): import("react").JSX.Element;
/** One section of the Session panel in a box of its own, as Claude Code draws its sections (the owner, 2026-10-22). */
export declare const SideBox: ({ className, ...r }: ComponentProps<"div">) => import("react").JSX.Element;
export declare const SidebarFolded: ({ className, ...r }: ComponentProps<"nav">) => import("react").JSX.Element;
export interface TopBarProps extends ComponentProps<'header'> {
    back?: ReactNode;
    end?: ReactNode;
}
/** The top bar: a seat for the back arrow that is always kept (so the tabs start at one place on every page), the
 *  tabs (children), and at the right the page's controls. */
export declare function TopBar({ back, end, className, children, ...rest }: TopBarProps): import("react").JSX.Element;

// ---- whole ----
/** Measured as the words show, as their box changes, and again as the pointer comes to them (a font that arrived late
 *  widens the words in a box that keeps its size). A `title` the page gives stands instead. `late`: measured as the pointer
 *  comes and not before - one of hundreds (`Picks` `grid`), which measured one by one as they show would hold the page still. */
export declare function Whole({ title, late, onMouseEnter, children, ...r }: ComponentProps<'span'> & {
    late?: boolean;
}): import("react").JSX.Element;
/** A place on disk in two parts, for a cut in the middle as Claude Code's (the owner, 2026-10-22: "C:\Proje…ClaudeCodeUI"):
 *  where it lies up to its last folder, and that last folder's name, which stays. Pure, so a test reads it. */
export declare function splitMiddle(text: string): [string, string];
/** Words cut in the middle where their room ends (the owner, 2026-10-22: a folder's location "shortened in the middle,
 *  as Claude"): the sheet gives way in the first part, with its "…", and keeps the last folder's name - so it is cut the
 *  same with no browser to measure it (the House theme document). Its whole under the pointer when, and only when, it is
 *  cut, measured as it shows and as its box changes. */
export declare function Middle({ text, className }: {
    text: string;
    className?: string;
}): import("react").JSX.Element;

// ---- colour-code ----
export interface Hsva {
    h: number;
    s: number;
    v: number;
    a: number;
}
export declare const clamp: (n: number, lo?: number, hi?: number) => number;
/** Any colour a theme writes, as #rrggbb or #rrggbbaa: hex as it is, anything else (rgb(), hsl(), oklch(), a name) as
 *  the browser reads it; null when it is no colour. */
export declare function hexOf(value: string): string | null;
export declare function toHsva(hex: string): Hsva;
export declare function toHex({ h, s, v, a }: Hsva): string;

// ---- faces ----
/** Every face by its name, in the order the list shows them: the robot, the men, the women. */
export declare const FACES: Readonly<Record<string, string>>;

// ---- pop-press ----
export interface Spot {
    x: number;
    y: number;
}
export interface Box {
    left: number;
    right: number;
    top: number;
    bottom: number;
}
/** Whether a click closes the pop: pressed and released on the backdrop, outside its box. A click with no press (the
 *  keyboard's) or one that began or ended inside the box - a drag selecting a field's words - never does. */
export declare function closes(down: Spot | null, up: Spot, box: Box): boolean;
/** The text field the pop opened on has its words selected, so typing replaces them. True when it selected. */
export declare function selectField(at: Element | null): boolean;
/** What the pop opens on: where the browser put the keyboard, but never its head's own presses (fill the window, ×) - then the
 *  first thing it holds (an Editor's words too), else its foot's first press. Null when the keyboard is not in it. */
export declare function pastHead(d: Element): Element | null;
/** The keyboard back to what opened a pop that its page took away still open (a pop shut first is the browser's own): once
 *  it is gone, and only if nothing else has taken it. */
export declare function handBack(to: HTMLElement | null): void;

// ---- writer-engine ----
export type WriterDo = 'bold' | 'italic' | 'heading' | 'quote' | 'bullets' | 'numbers' | 'link';
export interface Engine {
    run: (what: WriterDo, href?: string) => void;
    set: (md: string) => void;
    destroy: () => void;
}
export interface EngineHow {
    label: string;
    readOnly?: boolean;
    onChange: (md: string) => void;
    onState: (on: Partial<Record<WriterDo, boolean>>) => void;
}
export declare function mount(host: HTMLElement, md: string, how: EngineHow): Engine;

// ---- editor-hover ----
/** The moment the pointer rests on a word before the tip is asked for (VS Code's own), and the moment it may take to
 *  cross onto the tip, or off it, before the tip leaves (menu.tsx's side menus' own). */
export declare const HOVER_WAIT = 300, HOVER_GRACE = 150;
/** A place in the file a page is asked about, 0-based as a language server counts, and the word there. */
export interface EditorPlace {
    line: number;
    col: number;
    word: string;
}
/** The Editor's own menu of places, `onDefinition`'s answer: its name and the page's rows (a `MenuList`). */
export interface EditorMenu {
    label: string;
    rows: ReactNode;
}
/** The problems on a word of a line (0-based, `from` to `to` its columns), every severity, the worst first: the tip's. */
export declare function problemsOn(list: ReadonlyArray<EditorProblem>, line: number, from: number, to: number): EditorProblem[];
/** The word under the pointer, or at the cursor: its own span (`.at-editor-word`), `link` while Cmd is held. */
export declare const wordIs: import("@codemirror/state").StateEffectType<{
    from: number;
    to: number;
    link: boolean;
} | null>;
export declare const wordField: StateField<DecorationSet>;
/** The word a point of the window stands on: only on its letters, never on space, a gutter or past a line's end. */
export declare function wordAtPoint(v: EditorView, x: number, y: number): {
    from: number;
    to: number;
} | null;
export declare const placeOf: (s: EditorState, from: number, to: number) => EditorPlace;
/** The one hover tip: `.at-tip`'s look, the problems on the word first, each in TreeHit `problem`'s manner - its
 *  severity's named glyph, its message, its source quiet after it -, then a hairline, then the server's words (`html`,
 *  the page's safe HTML) as `Prose` `tip`. It floats above `at` (below with no room) as every tip does (float.ts); the
 *  Editor stands it at the word, the reference over a file. `tipRef` hands the Editor its box. A suggestion's tip
 *  (`side` 'beside' the lit row, editor-complete.tsx) leads with `sign` - a line of words first (`note`: "Add import from
 *  …"), then the signature in the code font, its kind a quiet word after it (`kind`) - then its documentation. */
export declare function EditorTip({ problems, html, at, again, tipRef, side, sign, kind, note, className, ...rest }: {
    problems?: ReadonlyArray<EditorProblem>;
    html?: string | null;
    at: () => Element | null | undefined;
    again?: unknown;
    tipRef?: RefObject<HTMLDivElement | null>;
    side?: FloatHow['side'];
    sign?: string;
    kind?: string;
    note?: string | null;
} & ComponentProps<'div'>): import("react").JSX.Element;

// ---- editor-complete ----
/** One suggestion as the page gives it: `kind` one of the protocol's 25 by name ('enum-member'); `edit` columns on the
 *  cursor's line (0-based), null when the label replaces the word typed. */
export interface EditorCompletion {
    id: string;
    label: string;
    kind: string;
    detail: string | null;
    edit: {
        from: number;
        to: number;
        text: string;
    } | null;
}
export interface EditorCompletions {
    items: EditorCompletion[];
    incomplete: boolean;
}
/** A change elsewhere in the file a pick brings with it (an import), 0-based; `old`, the text it replaces as it stood
 *  when resolved: it goes in only over that same text. */
export interface EditorEdit {
    line: number;
    col: number;
    endLine: number;
    endCol: number;
    text: string;
    old?: string;
}
/** An item's details: its signature, its documentation as the page's safe HTML, the imports it needs, and `note`, a line
 *  of the page's words over the signature ("Add import from "./layout""). */
export interface EditorResolved {
    detail: string | null;
    html: string | null;
    more: EditorEdit[];
    note?: string | null;
}
export type EditorCompleteAt = EditorPlace & {
    trigger: string | null;
    asked: boolean;
};
export declare const KIND_GLYPH: Record<string, Glyph>;
/** A kind's glyph and its words ("enum member", "colour"); a kind not named the one glyph for any other. */
export declare const kindOf: (kind: string) => [Glyph, string];
/** The items for the word typed so far: those starting with it first, then those holding it, each in the server's order. */
export declare function narrow(all: ReadonlyArray<EditorCompletion>, typed: string): EditorCompletion[];
/** The rows of the list: each its kind's glyph (unlabelled), the name with the letters typed, its name and kind said. */
export declare const rowsOf: (items: ReadonlyArray<EditorCompletion>, typed: string) => SuggestItem[];
/** The lit row's signature: the server's, when it holds the name; else the name, and under it what the server said. */
export declare const signOf: (c: EditorCompletion, detail: string | null | undefined) => string;
/** Where a pick lands: the word's start, the cursor, and the column on its line the list was answered at. */
export interface PickAt {
    from: number;
    head: number;
    col: number;
}
/** The one change a pick makes on `s`, as it stood when the pick was made: the server's `edit` (its end at the column the
 *  list was answered at moved to the cursor, as the host moves it when asked again; both ends kept on the cursor's line),
 *  or the label over the word; with it every one of `more` - each inside the file, over exactly its `old`, none
 *  overlapping another or the pick - or none of them, never half (the security review of 5 Dec 2026, findings 3 to 5). */
export declare function pickChange(s: EditorState, at: PickAt, it: EditorCompletion, more?: ReadonlyArray<EditorEdit>): {
    changes: ChangeSet;
    anchor: number;
};
/** A pick waited on its details goes in only on the text, the cursor and the list's question as they were. */
export declare const stillAt: (was: EditorState, now: EditorState, seq: number, seqNow: number) => boolean;
/** Whether the word stands in sight in the code: inside the scroller, clear of the gutters at its left. */
export declare const wordShows: (w: {
    left: number;
    right: number;
    top: number;
    bottom: number;
} | null, box: {
    left: number;
    right: number;
    top: number;
    bottom: number;
}, gutter: number) => boolean;
/** How long a pick waits for the details of a row not yet resolved (its imports), before it goes in without them. */
export declare const PICK_WAIT = 1000;
export interface Completing {
    extension: Extension;
    open: () => boolean;
    ask: () => void;
    node: ReactNode;
}
/** The suggestions for one Editor: `said` its page's `complete`, `resolve` and `triggers` as they stand, `off` while it
 *  takes none (read only, a proposal, the inline box), `onOpen` when a list comes (the hover tip leaves). */
export declare function useComplete(view: RefObject<EditorView | null>, said: RefObject<{
    complete?: (at: EditorCompleteAt) => Promise<EditorCompletions | null>;
    resolve?: (id: string) => Promise<EditorResolved | null>;
    triggers?: string[];
}>, off: () => boolean, onOpen: () => void): Completing;

// ---- writer-md ----
/** Markdown's own schema, and `raw`: a block kept as written, shown as its source and never edited. */
export declare const schema: Schema<keyof import("orderedmap").default<import("prosemirror-model").NodeSpec>, keyof import("orderedmap").default<import("prosemirror-model").MarkSpec>>;
export declare function parse(md: string): Node;
export declare function serialize(doc: Node): string;

// ---- unified ----
export interface DiffLine {
    kind: 'add' | 'del' | 'ctx' | 'hunk';
    text: string;
    old: number | null;
    new: number | null;
}
/** git's unified diff as lines with their numbers. The file header lines are dropped; a hunk head is kept as its own line. */
export declare function parseUnified(diff: string): DiffLine[];
/** The line a comment is about: the new number for an added or kept line, the old number for a removed one. */
export declare const lineKey: (l: DiffLine) => string;
