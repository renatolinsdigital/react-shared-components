# Button

A native `<button>`, or with `href` a link, in four variants and three sizes: a pill with
uppercase text, drawn from the theme tokens.

## Usage

```tsx
import { Button } from 'rl-react-components';

<Button type="submit">Save project</Button>
<Button type="button" variant="secondary" onClick={openPreview}>Preview</Button>
<Button type="button" variant="ghost" size="small">Cancel</Button>
<Button type="button" variant="danger">Delete</Button>
<Button type="submit" fullWidth size="large">Send message</Button>
```

## As a link

An action that goes to another place is a link, even when it looks like a button. Pass `href`
and the component renders one `<a>`. Never put a `Button` inside a link: that nests one control
in another, which is invalid HTML and two Tab stops for one action.

```tsx
<Button href="/contact">Start a project</Button>
<Button href={resumeUrl} target="_blank" variant="secondary">Download PDF</Button>
```

With a router, pass its link component as `as`: it receives `href`, the classes and the rest. A
link component that takes another prop for the address needs a small wrapper:

```tsx
function AppLink({ href, ...props }: React.ComponentProps<'a'>) {
  return <RouterLink to={href} {...props} />;
}

<Button as={AppLink} href="/contact">Start a project</Button>;
```

## Props

| Prop        | Type                                              | Default     | Description                                  |
| ----------- | ------------------------------------------------- | ----------- | -------------------------------------------- |
| `variant`   | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'primary'` | Visual weight. See below.                    |
| `size`      | `'small' \| 'medium' \| 'large'`                  | `'medium'`  | Padding and font size.                       |
| `fullWidth` | `boolean`                                         | `false`     | Stretches the button to its container.       |
| `children`  | `ReactNode`                                       | required    | The label. Icons sit beside text with a gap. |
| `className` | `string`                                          | none        | Added after the internal classes.            |
| `href`      | `string`                                          | none        | Makes it a link to this address.             |
| `target`    | `string`                                          | none        | The link's `target`. Only with `href`.       |
| `rel`       | `string`                                          | none        | The link's `rel`. Only with `href`.          |
| `as`        | `ElementType`                                     | see above   | What renders, such as a router's link.       |

Every other `<button>` attribute (`type`, `onClick`, `disabled`, `aria-*`) passes straight
through. A link gets no `type`. A `disabled` link renders as an `<a>` with no `href` and
`aria-disabled`: it cannot be followed, focused or clicked, and none of the event handlers or
the `tabIndex` it is given apply.

### Variants

| Variant     | Looks like                           | Use for                      |
| ----------- | ------------------------------------ | ---------------------------- |
| `primary`   | Accent fill, glows on hover          | The main action of a view    |
| `secondary` | Outline that turns accent on hover   | A second, lighter action     |
| `ghost`     | Text only, faint background on hover | Cancel, close, minor actions |
| `danger`    | Red outline, red tint on hover       | Delete and other destructive |

## Accessibility

- It is a native `<button>`: it takes focus, answers to Enter and Space, and keeps the browser's
  focus ring. With `href` it is a native link: announced as a link, and followed with Enter.
- A link that opens a new tab (`target="_blank"`) should say so in its text or its name.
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
- A disabled button, a disabled link included, is dimmed to half its opacity, shows a
  not-allowed cursor, and has no hover or press look. Dimmed text can fall under the contrast of
  AA, which WCAG allows for a control that is not available, so say why where it matters.
- In print the primary button keeps its fill, which its label is read against, although
  printing drops backgrounds. The other variants are text and borders, which print as they are.
