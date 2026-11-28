# Button

A native `<button>` in four variants and three sizes: a pill with uppercase text, drawn from the
theme tokens.

## Usage

```tsx
import { Button } from 'react-shared-components';

<Button type="submit">Save project</Button>
<Button type="button" variant="secondary" onClick={openPreview}>Preview</Button>
<Button type="button" variant="ghost" size="small">Cancel</Button>
<Button type="button" variant="danger">Delete</Button>
<Button type="submit" fullWidth size="large">Send message</Button>
```

## Props

| Prop        | Type                                              | Default     | Description                                  |
| ----------- | ------------------------------------------------- | ----------- | -------------------------------------------- |
| `variant`   | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'primary'` | Visual weight. See below.                    |
| `size`      | `'small' \| 'medium' \| 'large'`                  | `'medium'`  | Padding and font size.                       |
| `fullWidth` | `boolean`                                         | `false`     | Stretches the button to its container.       |
| `children`  | `ReactNode`                                       | required    | The label. Icons sit beside text with a gap. |
| `className` | `string`                                          | none        | Added after the internal classes.            |

Every other `<button>` attribute (`type`, `onClick`, `disabled`, `aria-*`) passes straight through.

### Variants

| Variant     | Looks like                           | Use for                      |
| ----------- | ------------------------------------ | ---------------------------- |
| `primary`   | Accent fill, glows on hover          | The main action of a view    |
| `secondary` | Outline that turns accent on hover   | A second, lighter action     |
| `ghost`     | Text only, faint background on hover | Cancel, close, minor actions |
| `danger`    | Red outline, red tint on hover       | Delete and other destructive |

## Accessibility

- It is a native `<button>`: it takes focus, answers to Enter and Space, and keeps the browser's
  focus ring.
- Its accessible name is its text. A button that holds only an icon has no text to read, so give
  it `aria-label`:

  ```tsx
  <Button type="button" variant="ghost" aria-label="Close the menu">
    <CloseIcon aria-hidden="true" />
  </Button>
  ```

- Nothing enforces that: `children` can be anything, and TypeScript cannot tell an icon from
  text. The library's own icon buttons (`Tag`'s remove button, a toast's close button, the
  `MarkdownEditor` toolbar) draw their icons themselves, so they require their names as props.
- For a toggle, pass `aria-pressed`.

## Notes

- The browser default for `type` is `submit`. Inside a form, a button that should not submit the
  form needs `type="button"`.
- The children sit in an inner `<span>` above a hover overlay, so the overlay never covers the
  label.
- There is no disabled style yet: `disabled` works, but the button looks the same.
