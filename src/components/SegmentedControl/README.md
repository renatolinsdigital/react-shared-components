# SegmentedControl

Picks exactly one of a few options, drawn as the parts of one control: a view (list or grid), a
period, the language a form edits. Where nothing may be picked, or the list is long, use a
[`TagGroup`](../TagGroup/README.md) with `selection="single"`, or a
[`Select`](../Select/README.md).

## Usage

```tsx
import { SegmentedControl } from 'rl-react-components';

<SegmentedControl
  label="Editing"
  options={[
    { value: 'en', label: 'English', lang: 'en' },
    { value: 'pt', label: 'Português', lang: 'pt-BR' },
  ]}
  value={editLanguage}
  onChange={setEditLanguage}
/>

// In a form, with its own name, and the label only for screen readers
<SegmentedControl label="View" hideLabel name="view" defaultValue="list" options={views} />
```

## Props

| Prop           | Type                       | Default        | Description                                  |
| -------------- | -------------------------- | -------------- | -------------------------------------------- |
| `label`        | `string`                   | required       | Shown above the options. It names the group. |
| `hideLabel`    | `boolean`                  | `false`        | Keeps the label for screen readers only.     |
| `options`      | `{ value, label, lang }[]` | required       | The options, in order. `lang` is optional.   |
| `value`        | `string`                   | none           | The picked value, kept by the app.           |
| `defaultValue` | `string`                   | none           | The value picked at first, without `value`.  |
| `onChange`     | `(value: string) => void`  | none           | Called with the value of each pick.          |
| `name`         | `string`                   | one of its own | The field's name in a form.                  |
| `disabled`     | `boolean`                  | `false`        | No option can be picked.                     |
| `className`    | `string`                   | none           | Added to the outer element.                  |

## Behaviour

- Give a `name` to send the pick with a form. Without one, the control makes a name that keeps
  it apart from every other. Two controls given the same `name` outside any form act as one.
- With no `value` and no `defaultValue`, nothing is picked until the visitor picks.
- Where the options do not fit on one row, they wrap.

## Accessibility

- It is a `fieldset` named by its `legend`, holding native radio buttons, so a screen reader
  announces the group, each option and which one is picked.
- Tab reaches the group once, at the picked option. The arrows pick the next or the previous.
- `lang` on an option has screen readers say it in its own language.
- Keyboard focus shows as an accent outline around the option. In forced colours, the picked
  option takes the system's highlight colour.

## Print

The picked option keeps its accent fill in print, which its label is read against.
