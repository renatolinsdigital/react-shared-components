# Select

A labelled native `<select>` with a custom arrow and, with a `placeholder`, an empty first
option.

## Usage

```tsx
import { Select } from 'rl-react-components';

<Select
  label="Service"
  placeholder="Select a service..."
  options={[
    { value: 'website', label: 'Website' },
    { value: 'branding', label: 'Branding' },
  ]}
  value={service}
  onChange={(event) => setService(event.target.value)}
/>

// A field that always has a value takes no placeholder
<Select label="Contract" options={contracts} value={contract} onChange={changeContract} />
```

## Props

| Prop          | Type                                 | Default   | Description                                          |
| ------------- | ------------------------------------ | --------- | ---------------------------------------------------- |
| `options`     | `{ value: string; label: string }[]` | required  | The choices, in order.                               |
| `placeholder` | `string`                             | none      | The text of an empty first option.                   |
| `label`       | `string`                             | none      | Shown above the select and tied to it.               |
| `compact`     | `boolean`                            | `false`   | Less padding, for a field in a row of controls.      |
| `hint`        | `string`                             | none      | A line under the select that describes it.           |
| `id`          | `string`                             | generated | Kept when given; otherwise one comes from `useId()`. |
| `className`   | `string`                             | none      | Added to the wrapper, not the select.                |

Every other `<select>` attribute (`value`, `defaultValue`, `onChange`, `required`, `name`) passes
straight through.

## Accessibility

- The label is tied to the select with `htmlFor`, so screen readers announce it and a click on it
  opens the select.
- With no visible label, name the select with `aria-label` (or `aria-labelledby`), which passes
  through.
- A `hint` describes the select (`aria-describedby`), after any description the caller passes.
- It is a native `<select>`, so the keyboard and the phone's own picker work as usual.

## Notes

- Without a `placeholder` the select starts on its first option, and the visitor cannot clear it.
- The placeholder option has the value `""`. Add `required` to stop a form submitting until the
  visitor picks something real.
- Uncontrolled, pass `defaultValue=""` so the placeholder shows first.
- The arrow is an inline SVG in a fixed grey (`#999`) that reads in both modes but does not
  follow them.
