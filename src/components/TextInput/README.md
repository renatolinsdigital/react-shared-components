# TextInput

A labelled `<input>` with an optional hint and error message underneath.

## Usage

```tsx
import { TextInput } from 'rl-react-components';

<TextInput label="Name" placeholder="Ada Lovelace" />

<TextInput
  label="Email"
  type="email"
  value={email}
  onChange={(event) => setEmail(event.target.value)}
  error={emailError}
/>
```

## Props

| Prop        | Type      | Default   | Description                                                                          |
| ----------- | --------- | --------- | ------------------------------------------------------------------------------------ |
| `label`     | `string`  | none      | Shown above the input and tied to it. Without it, pass `aria-label`.                 |
| `hint`      | `string`  | none      | A line under the input that describes it.                                            |
| `error`     | `string`  | none      | Turns the border red, shows the message below the input and marks the input invalid. |
| `compact`   | `boolean` | `false`   | Less padding, for a field in a row of controls.                                      |
| `id`        | `string`  | generated | Kept when given; otherwise one comes from `useId()`.                                 |
| `className` | `string`  | none      | Added to the wrapper, not the input.                                                 |

Every other `<input>` attribute (`type`, `value`, `onChange`, `required`, `autoComplete`) passes
straight through to the input.

## Compact

`compact` takes padding away, for a field in a row of controls such as a name and an "Add"
button. The typed text stays at 16px, so the field is still easy to read, and iOS does not zoom
in when it takes the focus.

## Accessibility

- The `<label>` points at the input with `htmlFor`, so a screen reader announces the field by its
  label and a click on the label focuses the input.
- With no visible label, name the input with `aria-label` (or `aria-labelledby`), which passes
  through: `<TextInput aria-label="Search posts" type="search" />`.
- A `hint` and an `error` describe the input (`aria-describedby`), so a screen reader reads them
  with the field; an `error` also sets `aria-invalid`. A description the caller passes in
  `aria-describedby` is kept: it is read first, then the hint, then the error.
- The error is not announced the moment it appears. On a failed submit, move focus to the first
  field with an error, and it is read then.
- On focus the border turns accent and a soft accent ring appears in place of the browser outline.
