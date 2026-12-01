# Slider

Picks a number from a range, by dragging a thumb or with the arrow keys. For a value where
about right is good enough, such as a count of items or a volume. Where the exact number
matters, use a [`TextInput`](../TextInput/README.md) with `type="number"`.

## Usage

```tsx
import { Slider } from 'rl-react-components';

<Slider
  label="Posts shown on home"
  min={1}
  max={30}
  marks={[1, 10, 20, 30]}
  value={postCount}
  onChange={(event) => setPostCount(Number(event.target.value))}
/>

<Slider label="Opacity" min={0} max={1} step={0.05} defaultValue={0.6}
  formatValue={(share) => `${Math.round(share * 100)}%`} />
```

## Props

| Prop           | Type                        | Default  | Description                                       |
| -------------- | --------------------------- | -------- | ------------------------------------------------- |
| `label`        | `string`                    | required | Names the slider, and shows above it.             |
| `hideLabel`    | `boolean`                   | `false`  | Keeps the label for screen readers only.          |
| `value`        | `number`                    | none     | The picked number, kept by the app.               |
| `defaultValue` | `number`                    | halfway  | The number picked at first, without `value`.      |
| `min`, `max`   | `number`                    | 0, 100   | The ends of the range.                            |
| `step`         | `number`                    | 1        | The distance between numbers, counted from `min`. |
| `formatValue`  | `(value: number) => string` | none     | Writes a value as text, shown and read.           |
| `showValue`    | `boolean`                   | `true`   | Shows the value beside the label.                 |
| `marks`        | `number[]`                  | none     | Numbers printed under the track, at their places. |
| `hint`         | `string`                    | none     | A line under the slider that describes it.        |
| `className`    | `string`                    | none     | Added to the outer element.                       |

Every other `<input>` attribute (`onChange`, `name`, `disabled`, `id`, `style`, `ref`) passes
straight through to the input. `onChange` runs as the thumb moves, and the number is
`Number(event.target.value)`.

## Behaviour

- A value outside the ends, or between two steps, is shown as the input holds it: within the
  ends and on a step.
- Resetting its form puts the thumb and the shown value back.
- `marks` are printed as plain numbers. One outside the ends is left out.

## Accessibility

- It is a native range input named by its `label`, so a screen reader announces its value and
  ends. The arrows move it by a step, Home and End go to the ends, and Page Up and Page Down
  move further.
- With `formatValue`, its text is the value a screen reader reads (`aria-valuetext`).
- The value beside the label and the `marks` are hidden from screen readers, which have the
  slider's own value.
- The input is 24px tall, the smallest target WCAG 2.2 asks for. Keyboard focus shows as an
  accent outline around the thumb.
- In forced colours the track and the thumb take system colours. Visitors who ask for reduced
  motion see the thumb grow under the pointer at once.

## Print

The thumb, the filled side of the track and the value print, although they are backgrounds. The
rest of the track prints as an outline, so which side is filled reads in the dark palette too.
