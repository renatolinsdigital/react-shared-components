# Components

Every component and hook, by group. Each component has a README beside its code, with every
prop, an example, and a section on accessibility. The demo page shows each one live.

The habits they share (`variant` and `size`, `as`, `className`, how names are given) are in
[The design system](design-system.md#how-a-components-api-is-shaped).

## Foundations

| Component                                | What it does                                                    |
| ---------------------------------------- | --------------------------------------------------------------- |
| [Text](../src/components/Text/README.md) | Text in the type roles, sizes, weights and tones of the system. |
| [Icon](../src/components/Icon/README.md) | Line icons in the colour of the text around them.               |

How the system draws, sizes and places icons, `Icon`'s and an app's own, is under
[Iconography](design-system.md#iconography).

## Layout

| Component                                                    | What it does                                                         |
| ------------------------------------------------------------ | -------------------------------------------------------------------- |
| [Container](../src/components/Container/README.md)           | Centres content and caps its width at a breakpoint, 640px to 1600px. |
| [Section](../src/components/Section/README.md)               | A full-width page band with vertical rhythm.                         |
| [PageHero](../src/components/PageHero/README.md)             | The intro block of a listing page, with a counter badge.             |
| [PageTransition](../src/components/PageTransition/README.md) | Fades content in whenever a key (the route) changes.                 |

## Navigation

| Component                                            | What it does                                                             |
| ---------------------------------------------------- | ------------------------------------------------------------------------ |
| [SideNav](../src/components/SideNav/README.md)       | A vertical menu of links in titled groups, with icons. Fills its column. |
| [Tabs](../src/components/Tabs/README.md)             | A row of tabs with the selected one's panel under it.                    |
| [Pagination](../src/components/Pagination/README.md) | Moves through the pages of a list, with a field to go to one by number.  |

## Forms

| Component                                                        | What it does                                      |
| ---------------------------------------------------------------- | ------------------------------------------------- |
| [Button](../src/components/Button/README.md)                     | A pill button, or a link that looks like one.     |
| [IconButton](../src/components/IconButton/README.md)             | A button that shows only an icon, with a name.    |
| [TextInput](../src/components/TextInput/README.md)               | A labelled input with an error message.           |
| [TextArea](../src/components/TextArea/README.md)                 | A labelled, vertically resizable text area.       |
| [Select](../src/components/Select/README.md)                     | A labelled native select, placeholder optional.   |
| [Checkbox](../src/components/Checkbox/README.md)                 | A native checkbox drawn as a selectable tile.     |
| [Switch](../src/components/Switch/README.md)                     | Turns one thing on or off, at once.               |
| [SegmentedControl](../src/components/SegmentedControl/README.md) | Picks one of a few options, drawn as one control. |
| [Slider](../src/components/Slider/README.md)                     | Picks a number from a range, showing its value.   |

## Tags

| Component                                          | What it does                                           |
| -------------------------------------------------- | ------------------------------------------------------ |
| [Tag](../src/components/Tag/README.md)             | A pill label: plain, a toggle button, or removable.    |
| [TagFilter](../src/components/TagFilter/README.md) | A row of tags that filters a list, with an "All" chip. |
| [TagGroup](../src/components/TagGroup/README.md)   | Labelled toggle tags, to pick several or one.          |
| [LevelChip](../src/components/LevelChip/README.md) | A name with its level in dots, such as a skill.        |

## Content

| Component                                                    | What it does                                                   |
| ------------------------------------------------------------ | -------------------------------------------------------------- |
| [Card](../src/components/Card/README.md)                     | A titled surface; with `href`, a link that lifts and glows.    |
| [Accordion](../src/components/Accordion/README.md)           | Titles that open and close their content.                      |
| [Markdown](../src/components/Markdown/README.md)             | Renders Markdown safely, with GitHub tables and strikethrough. |
| [MarkdownEditor](../src/components/MarkdownEditor/README.md) | A Markdown text area with a toolbar and a live preview.        |
| [ShimmerImage](../src/components/ShimmerImage/README.md)     | An image that shimmers while loading, then fades in.           |

## Feedback

| Component                                  | What it does                                                    |
| ------------------------------------------ | --------------------------------------------------------------- |
| [Toast](../src/components/Toast/README.md) | `ToastProvider` and `useToast()`: stacked, timed notifications. |

## Canvas effects

| Component                                                      | What it does                                     |
| -------------------------------------------------------------- | ------------------------------------------------ |
| [MatrixContainer](../src/components/MatrixContainer/README.md) | Katakana rain behind its children, tunable live. |
| [OrbitalDots](../src/components/OrbitalDots/README.md)         | A drifting particle network behind its children. |

Canvases cannot read the colour tokens, so both take their colour in `config`: see
[Theming](theming.md#canvases).

## Hooks

Both are documented in [src/hooks/README.md](../src/hooks/README.md).

| Hook                 | What it does                                               |
| -------------------- | ---------------------------------------------------------- |
| `useDragReorder`     | Drag-and-drop reordering for a list, on HTML5 drag events. |
| `useRotatingMessage` | Cycles through messages on a timer, with a fade.           |
