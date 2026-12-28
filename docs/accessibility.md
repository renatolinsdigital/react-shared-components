# Accessibility

The components bring the roles, states and wiring; the app brings the words. Every name a screen
reader reads arrives as a prop, in the page's language, and where a control would otherwise have
no name at all, TypeScript requires the prop.

Each component's README has the details under "Accessibility".

## Contents

- [Words come from the app](#words-come-from-the-app)
- [How each control gets its name](#how-each-control-gets-its-name)
- [States, errors and announcements](#states-errors-and-announcements)
- [Keyboard](#keyboard)
- [Motion](#motion)
- [Contrast](#contrast)

## Words come from the app

No component holds a word of interface text. Anything a visitor reads arrives as a prop:
`Select`'s `placeholder`, `TagFilter`'s `allLabel` and `groupLabel`, `Tag`'s `removeLabel`,
`ToastProvider`'s `dismissLabel`, the `label` and `labels` of `MarkdownEditor` and `Pagination`,
`SideNav`'s `label` and every link and group title. Pass them in the page's language. That includes the names only a
screen reader hears.

## How each control gets its name

| Component                              | Named by                                                                     | Required                                  |
| -------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------- |
| `TextInput`, `TextArea`, `Select`      | `label`, tied to the field with `htmlFor`                                    | No: without a visible label, `aria-label` |
| `Checkbox`                             | `label`, which wraps the input                                               | Yes                                       |
| `Switch`                               | `label`, which wraps the input; `hideLabel` hides it                         | Yes                                       |
| `SegmentedControl`                     | `label`, the legend of its fieldset; `hideLabel` hides it                    | Yes                                       |
| `Slider`                               | `label`, tied to the input; `hideLabel` hides it                             | Yes                                       |
| `Tabs` row                             | `label`, which names the `tablist`; each tab by its `label`                  | Yes                                       |
| `LevelChip` dots                       | `levelLabel`, the level in words                                             | Yes                                       |
| `TagGroup`                             | `label`, the legend of its fieldset                                          | Yes                                       |
| `MarkdownEditor` text area             | `label`                                                                      | Yes                                       |
| `MarkdownEditor` toolbar buttons       | `labels.actions`, one name per button                                        | Yes, every one                            |
| `Tag` remove button (`×`)              | `removeLabel`                                                                | Yes, whenever `onRemove` is set           |
| `IconButton`                           | `label`, also its tooltip                                                    | Yes                                       |
| Toast close button (`×`)               | `ToastProvider`'s `dismissLabel`                                             | Yes                                       |
| `Button`                               | Its text, or `aria-label` when it holds only an icon                         | No: see below                             |
| `Card` with `href`                     | Its `title`; the description becomes its description                         | Yes                                       |
| `Accordion` item                       | Its `title`, the text of the `<summary>`                                     | Yes                                       |
| `ShimmerImage`                         | `alt`, or `""` for a decorative picture                                      | Yes                                       |
| `TagFilter` row                        | `groupLabel`, which makes the row a named group                              | No                                        |
| `SideNav`                              | `label`, which names its navigation landmark                                 | Yes                                       |
| `Pagination`                           | `label`, which names its navigation landmark                                 | Yes                                       |
| `Pagination`'s buttons and go-to field | `labels`, one name per control; a page number by itself, or by `labels.page` | Yes, except `labels.page`                 |
| `Section`                              | `aria-labelledby` or `aria-label`, which make it a landmark                  | No                                        |

```tsx
// A visible label names the field; without one, aria-label does
<TextInput label="Email" type="email" />
<TextInput aria-label="Search posts" type="search" />

// A button's text is its name; an icon alone needs aria-label
<Button type="button">Save</Button>
<Button type="button" variant="ghost" aria-label="Copy the link">
  <Icon name="copy" />
</Button>

// Icon hides itself from screen readers; an icon of the app's own needs aria-hidden
<Button type="button" variant="ghost" aria-label="Close the menu">
  <CloseIcon aria-hidden="true" />
</Button>

// The library's own icon buttons take their names as props
<Tag label="SCSS" onRemove={removeScss} removeLabel="Remove SCSS" />
<ToastProvider dismissLabel="Dismiss notification">{children}</ToastProvider>
```

Two places work differently from the rest:

- **`Button` cannot enforce a name.** `IconButton` and the library's own icon buttons hold an
  icon alone, so they can demand a name. `Button` renders whatever `children` it is given, and TypeScript
  cannot tell text from an icon, so an icon-only `Button` without `aria-label` still compiles.
  Naming it is up to the caller.
- **The fields' `label` is optional, the editor's is not.** `TextInput`, `TextArea` and `Select`
  pass every other attribute through, so `aria-label` or `aria-labelledby` can name them instead.
  `MarkdownEditor` passes nothing through to its text area, so `label` is its only name and is
  required.

## States, errors and announcements

- Clickable `Tag`s, and the tags of `TagFilter` and `TagGroup`, report `aria-pressed`.
- `Checkbox` is a native checkbox, so it reports whether it is ticked on its own. `Switch` is one
  with the `switch` role, reported as on or off.
- `SegmentedControl` holds native radio buttons, so the picked option is reported on its own.
- `Tabs` reports the selected tab with `aria-selected`, and ties each tab to its panel.
- `Slider` is a native range input. With `formatValue`, its text is the value read out.
- A disabled `Button` is dimmed. Dimmed text can fall under the contrast of AA, which WCAG
  allows for a control that is not available, so say why where it matters.
- `Accordion` items are native `<details>`, so each title reports whether it is expanded.
- `SideNav` marks its current link with `aria-current`: `page` by default, or `location` for links
  to sections of one page.
- `Pagination` marks the current page with `aria-current`. At an end of the list, its step is
  `aria-disabled` rather than `disabled`, so it keeps the focus of the visitor who pressed it.
- A `hint` on `TextInput`, `TextArea` or `Select` describes the field (`aria-describedby`), so a
  screen reader reads it with the field.
- `TextInput`'s `error` describes the input (`aria-describedby`) and sets `aria-invalid`, so a
  screen reader reads it with the field. It is not announced when it appears: on a failed submit,
  move focus to the first field with an error.
- A number that `Pagination`'s go-to field refuses is announced when Enter is pressed
  (`role="alert"`), describes the field and sets `aria-invalid`. The focus stays in the field.
- Toasts are announced. The stack is a polite live region (`role="status"`), there before the
  first toast, so a screen reader reads each new message once it finishes what it is saying. The
  variant's colour and icon do not reach it, so write the message to say what happened ("Could
  not save the post").

## Keyboard

- Everything clickable is a `<button>` or a link, so it takes focus and answers to Enter (and
  Space, for buttons). The library's buttons say `type="button"`, so none of them submits a form.
- An `Accordion` title takes focus with Tab, and Enter or Space opens and closes it.
- `Tabs` and `SegmentedControl` are one stop for Tab each. In `Tabs` the left and right arrows,
  Home and End move along the row; in `SegmentedControl` the arrows pick, as with any radios.
- `Switch` turns with Space. `Slider` moves with the arrows, Home, End, Page Up and Page Down.
- `Pagination`'s go-to field goes to the page with Enter, and submits no form around it.
- In `MarkdownEditor`, Tab indents. Shift+Tab moves focus back, and Escape, then Tab, moves it
  on. `labels.tabHint` tells screen reader users how.
- `useDragReorder`'s dragging needs a mouse. `moveItem` reorders from buttons, for the keyboard
  and touch:

  ```tsx
  const { getItemProps, moveItem } = useDragReorder(tasks, setTasks);

  <Button type="button" aria-label={`Move ${task} up`} onClick={() => moveItem(index, index - 1)}>
    ↑
  </Button>
  ```

- Fields and the editor show focus with an accent ring, link cards and checkboxes with an accent
  outline, and buttons and tags with the browser's own focus ring.

## Motion

- For visitors who prefer reduced motion (`prefers-reduced-motion: reduce`): toasts fade without
  sliding, cards and `LevelChip` do not lift, `Accordion` items open at once, `ShimmerImage` has
  no sweep or blur, the `Switch` thumb moves at once and the `Slider` thumb grows at once, the
  line under the `PageHero` title is drawn at once, `SideNav`'s accent bar appears without
  growing, and the canvases hold still. `MatrixContainer` and `OrbitalDots` draw one frame and
  stop, and follow the setting if it changes while the page is open. `PageTransition` keeps its
  fade, since nothing moves.
- Motion that runs on its own for more than five seconds should come with a way to pause it
  (WCAG 2.2.2). The pause control is the app's; the switch is `paused` on `MatrixContainer` and
  `OrbitalDots`, and the third argument of `useRotatingMessage`:

  ```tsx
  const [paused, setPaused] = useState(false);

  <MatrixContainer paused={paused}>...</MatrixContainer>
  <Button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>
    Pause animation
  </Button>
  ```

- The canvases are decorative and hidden from screen readers. The content over them is not.

## Contrast

Every text colour reaches the 4.5:1 of WCAG AA on the library's surfaces, except
`--color-text-muted`. The measured numbers, and what that means for the muted colour, are in
[Theming](theming.md#contrast).
