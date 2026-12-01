# Switch

Turns one thing on or off, at once, such as a setting that saves as soon as it changes. For a
choice sent later with a form, use a [`Checkbox`](../Checkbox/README.md).

## Usage

```tsx
import { Switch } from 'rl-react-components';

<Switch
  label="Available for hire"
  checked={isAvailable}
  onChange={(event) => saveAvailability(event.target.checked)}
/>

// Where the page already says what it switches
<Switch label="Show drafts" hideLabel />
```

## Props

| Prop        | Type      | Default  | Description                                       |
| ----------- | --------- | -------- | ------------------------------------------------- |
| `label`     | `string`  | required | Names the switch, and shows beside it.            |
| `hideLabel` | `boolean` | `false`  | Keeps the label for screen readers, out of sight. |
| `className` | `string`  | none     | Added to the outer label, not the input.          |

Every other `<input>` attribute (`checked`, `defaultChecked`, `onChange`, `name`, `value`,
`disabled`, `aria-describedby`) passes straight through to the input. `type` is always
`checkbox` and `role` is always `switch`.

## Accessibility

- It is a native checkbox with the `switch` role, so a screen reader announces the label and
  whether it is on.
- Keep the label the same whether it is on or off: the state says which. "Available for hire"
  works, "Turn availability off" does not.
- The input is transparent and covers the switch and its label, so it keeps its place for the
  keyboard and for touch exploration. Tab moves to it and Space turns it.
- Keyboard focus shows as an accent outline around the track.
- In forced colours the thumb still shows, and its side tells on from off.
- Visitors who ask for reduced motion see the thumb move at once.

## Print

An on switch keeps its accent track in print, where its thumb shows only against it. An off
one is a border and a thumb, which print as they are.
