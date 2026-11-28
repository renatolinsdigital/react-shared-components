# Card

A bordered surface with a title, and optionally a description, an icon tile, an eyebrow label
and content of your own. Give it an `href` and the whole card becomes a link: it lifts on hover
and focus, a soft accent glow follows the pointer, and an arrow slides in at the bottom right.

The demo page's overview grid is made of these cards.

## Usage

```tsx
import { Card } from 'react-shared-components';

<Card
  href="#container"
  icon={<LayoutIcon />}
  eyebrow="Layout"
  title="Container"
  description="Centres content and caps its width."
/>

<Card title="Release notes" description="Every change, newest first." headingLevel={3}>
  <ReleaseList />
</Card>

<Card as={RouterLink} href="/posts" title="Posts" />
```

## Props

| Prop           | Type                    | Default                         | Description                                                       |
| -------------- | ----------------------- | ------------------------------- | ----------------------------------------------------------------- |
| `title`        | `ReactNode`             | required                        | The title.                                                        |
| `description`  | `ReactNode`             | none                            | A line or two under the title.                                    |
| `icon`         | `ReactNode`             | none                            | Shown in an accent tile at the top left. Pass an icon about 18px. |
| `eyebrow`      | `ReactNode`             | none                            | A short label, such as a category: top right, or top left alone.  |
| `href`         | `string`                | none                            | Makes the whole card a link.                                      |
| `target`       | `string`                | none                            | Passed to the link, such as `"_blank"`.                           |
| `rel`          | `string`                | none                            | Passed to the link, such as `"noreferrer"`.                       |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | none                            | Renders the title as `<h2>` to `<h6>` instead of plain text.      |
| `as`           | `ElementType`           | `'a'` with `href`, else `'div'` | The element or component to render, such as a router's link.      |
| `children`     | `ReactNode`             | none                            | Content under the description.                                    |
| `className`    | `string`                | none                            | Added after the internal classes.                                 |
| `style`        | `CSSProperties`         | none                            | Inline styles on the card.                                        |
| `id`           | `string`                | none                            | The card's `id`.                                                  |

## Links and routers

With `href`, the card renders an `<a>`. To navigate through a router instead of loading a new
page, pass the router's link component as `as`: the card hands it `href` and every other prop it
would put on the `<a>`, and the component renders the `<a>`.

Without `href`, the card is plain content, with no hover effect. `as` still picks the element,
such as `'article'` or `'li'`.

## Layout

The card fills the width it is given and sizes its height to its content. To give a row of cards
one height, put them in a grid: a grid item stretches to its row. If each card sits in a wrapper,
such as an `<li>`, make the wrapper `display: grid` so the card stretches inside it too.

## Accessibility

- A link card is named by its title alone, and its description becomes the link's description,
  so a screen reader says "Container, link" rather than reading the whole card out as one name.
- The icon tile is hidden from screen readers. Say what the icon means in the title or the
  eyebrow.
- `headingLevel` puts the title in the page outline. Pick the level that follows the heading
  above the cards.
- A link card cannot hold anything interactive, such as a button or another link: interactive
  elements cannot nest. For a card with its own controls, leave out `href` and put the controls
  in `children`.
- Keyboard focus shows the same lift as hover, plus an accent outline. With reduced motion, the
  card does not move.
