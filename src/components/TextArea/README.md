# TextArea

A labelled `<textarea>` that the visitor can resize vertically.

## Usage

```tsx
import { TextArea } from 'rl-react-components';

<TextArea
  label="Message"
  placeholder="Tell me about your project"
  rows={5}
  value={message}
  onChange={(event) => setMessage(event.target.value)}
/>
```

## Props

| Prop        | Type     | Default   | Description                                          |
| ----------- | -------- | --------- | ---------------------------------------------------- |
| `label`     | `string` | none      | Shown above the text area and tied to it.            |
| `hint`      | `string` | none      | A line under the text area that describes it.        |
| `id`        | `string` | generated | Kept when given; otherwise one comes from `useId()`. |
| `className` | `string` | none      | Added to the wrapper, not the text area.             |

Every other `<textarea>` attribute (`rows`, `value`, `onChange`, `maxLength`, `required`) passes
straight through.

## Accessibility

- The label is tied to the field with `htmlFor`, so screen readers announce it and a click on it
  focuses the field.
- With no visible label, name the field with `aria-label` (or `aria-labelledby`), which passes
  through.
- A `hint` describes the field (`aria-describedby`), after any description the caller passes.
- On focus an accent ring takes the place of the browser outline.

## Notes

- The minimum height is 120px; `resize: vertical` lets the visitor make it taller.
- For Markdown with a toolbar and a preview, use
  [`MarkdownEditor`](../MarkdownEditor/README.md).
