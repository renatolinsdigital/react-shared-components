# IconButton

A button that shows only an icon, for actions such as edit, delete or close.

## Usage

```tsx
import { Icon, IconButton } from 'rl-react-components';

<IconButton label="Copy the link" icon={<Icon name="copy" />} onClick={copyLink} />

<IconButton variant="danger" label={`Delete ${tag}`} icon={<TrashIcon />} onClick={remove} />
```

The icon is a React element: the library's [`Icon`](../Icon/README.md), one of the app's own, or
one from another set.

## Props

| Prop        | Type                    | Default     | Description                                   |
| ----------- | ----------------------- | ----------- | --------------------------------------------- |
| `label`     | `string`                | required    | The button's name, and its tooltip.           |
| `icon`      | `ReactNode`             | required    | The icon.                                     |
| `variant`   | `'default' \| 'danger'` | `'default'` | `danger` turns red on hover, for deleting.    |
| `title`     | `string`                | `label`     | A tooltip of its own. The name stays `label`. |
| `className` | `string`                | none        | Added after the internal classes.             |

Every other `<button>` attribute (`onClick`, `disabled`, `aria-pressed`, `aria-expanded`) passes
straight through. `type` is `button` unless given, so it submits no form.

## Accessibility

- `label` is required: an icon says nothing to a screen reader. It is the button's accessible
  name, and the tooltip a pointer sees. The icon is hidden from screen readers.
- It is a native `<button>`: it takes focus, answers to Enter and Space, and keeps the browser's
  focus ring.
- It is at least 24 by 24px, the smallest target WCAG 2.2 asks for. Give it more room where it
  is the main control of a touch screen.
- For a toggle, pass `aria-pressed`, and keep the label the same in both states.
