# ModelList

The model list: every model a person can pick, filtered and searched.

**Objects.** `ModelPicker` (`opener`, `none`, `inline`, `wide`, `dial`, `menus`). Each is a key of `window.Madav`; its props are in `components/index.d.ts`.

**Use.** Use it wherever a model is picked; never a plain `Select` of model names. Rows stand at `list-row`; its search stands at its head.

**You provide.** `models` (the `PickerModel` list), `value`, `onChange`.

**The example.** The House theme reference's own "The model list" examples, live, in the face the page is on.
