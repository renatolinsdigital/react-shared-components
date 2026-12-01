# Checkbox

A native checkbox drawn as a tile: a small box and its label in a bordered card that takes the
accent when ticked. Several together make a list of options to pick from.

## Usage

```tsx
import { Checkbox } from 'rl-react-components';

<Checkbox label="Send me the newsletter" name="newsletter" />

<Checkbox label="Consulting" checked={wantsConsulting} onChange={toggleConsulting} />
```

A group of options sits in a `fieldset`, named by its `legend`. The layout is the app's:

```tsx
<fieldset>
  <legend>Services you're interested in</legend>
  {services.map((service) => (
    <Checkbox
      key={service.value}
      label={service.label}
      checked={selected.includes(service.value)}
      onChange={() => toggle(service.value)}
    />
  ))}
</fieldset>
```

## Props

| Prop        | Type     | Default  | Description                               |
| ----------- | -------- | -------- | ----------------------------------------- |
| `label`     | `string` | required | Shown beside the box. Names the checkbox. |
| `className` | `string` | none     | Added to the outer label, not the input.  |

Every other `<input>` attribute (`checked`, `defaultChecked`, `onChange`, `name`, `value`,
`disabled`, `required`, `aria-describedby`) passes straight through to the input. `type` is
always `checkbox`.

The tile fills the width it is given, and in a grid or a flex row it stretches to the height of
its neighbours.

## Accessibility

- It is a real `<input type="checkbox">` inside its `<label>`: a screen reader announces the
  label, the role and whether it is ticked, and a click anywhere on the tile ticks it.
- The input is transparent and covers the tile, so it keeps its place for the keyboard and for
  touch exploration. Tab moves to it and Space ticks it.
- Keyboard focus shows as an accent outline around the tile.
- The drawn box is hidden from screen readers, which read the input's own state.
- A group of checkboxes needs a name of its own: a `fieldset` and `legend`, as above.

## Print

A ticked box keeps its accent fill in print, which its tick is read against.
