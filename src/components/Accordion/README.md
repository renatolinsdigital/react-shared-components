# Accordion

A stack of items, each a title that opens and closes its content, for answers, details and
settings that need not all show at once. Built on the browser's own `<details>` and `<summary>`.

## Usage

```tsx
import { Accordion } from 'rl-react-components';

<Accordion
  headingLevel={3}
  defaultOpen={['price']}
  items={[
    { id: 'price', title: 'What does it cost?', content: <p>Nothing.</p> },
    { id: 'license', title: 'What is the license?', content: <p>MIT.</p> },
  ]}
/>

// One open at a time
<Accordion singleOpen items={questions} />
```

## Props

| Prop           | Type                       | Default  | Description                                           |
| -------------- | -------------------------- | -------- | ----------------------------------------------------- |
| `items`        | `{ id, title, content }[]` | required | The items, in order. `title` and `content` are nodes. |
| `defaultOpen`  | `string[]`                 | `[]`     | The ids of the items that start open.                 |
| `singleOpen`   | `boolean`                  | `false`  | Opening an item closes the one that was open.         |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6`    | none     | Renders each title as a heading of this level.        |
| `className`    | `string`                   | none     | Added to the outer element.                           |

## Behaviour

- The page itself holds which items are open: the accordion is uncontrolled. `defaultOpen` is
  read once, so a later render never closes what the visitor opened.
- With server rendering, give `defaultOpen` the same value on the server and in the browser. One
  worked out only in the browser, such as from the address bar, is ignored without a warning.
- With `singleOpen`, the items share a `name`, and the browser closes the others by itself. Only
  the first id of `defaultOpen` starts open. Browsers older than that feature (Chrome and Edge
  120, Safari 17.2, Firefox 130) let several stay open.
- It works before the page's scripts load, so a server-rendered accordion can be opened at once.
  With `singleOpen`, that includes closing the others.
- The content is in the page while closed. Some browsers search it with "find in page" and open
  the item that matches.
- The height animates where the browser can animate to `auto` through `::details-content`.
  Elsewhere an item opens at once.

## Accessibility

- Each title is the `<summary>` of a `<details>`: it takes focus, Enter and Space open and close
  it, and screen readers announce whether it is expanded.
- Pressing a title does one thing, so keep links and buttons out of `title`. They belong in
  `content`.
- `headingLevel` makes each title a heading, so pick the level that fits the page's outline.
  Some screen readers do not list a heading that sits inside a `<summary>`: where jumping from
  question to question by heading matters, check with the ones your visitors use.
- Keyboard focus shows as an accent outline around the title.
- The chevron is decorative and hidden from screen readers.
- Visitors who ask for reduced motion see items open, and the chevron turn, with no movement.
