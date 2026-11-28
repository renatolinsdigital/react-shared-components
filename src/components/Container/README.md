# Container

Centres its content and caps its width at one of five breakpoints, with side padding so text never
touches the screen edge.

## Usage

```tsx
import { Container } from 'react-shared-components';

<Container>Up to 1280px wide</Container>
<Container size="md">Up to 768px wide, for reading text</Container>
<Container as="article" size="md">{post}</Container>
```

## Props

| Prop        | Type                                    | Default  | Description                                    |
| ----------- | --------------------------------------- | -------- | ---------------------------------------------- |
| `children`  | `ReactNode`                             | required | The content.                                   |
| `size`      | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | `'xl'`   | The breakpoint whose width caps the container. |
| `as`        | `ElementType`                           | `'div'`  | The element to render, such as `'article'`.    |
| `className` | `string`                                | none     | Added after the internal classes.              |

## Sizes

| `size` | Name        | Width  | Description                                     |
| ------ | ----------- | ------ | ----------------------------------------------- |
| `sm`   | Small       | 640px  | Small mobile devices and larger phones.         |
| `md`   | Medium      | 768px  | Tablets and compact layouts.                    |
| `lg`   | Large       | 1024px | Laptops and small desktop screens.              |
| `xl`   | Extra Large | 1280px | Standard desktop screens. The default.          |
| `xxl`  | Ultra Wide  | 1600px | Large desktop monitors and wide-screen layouts. |

The widths are the library's breakpoints, `$breakpoints` in
[src/styles/\_theme.scss](../../styles/_theme.scss).

## Notes

- Side padding is 2rem; the width cap includes it (`box-sizing: border-box`), so the content of an
  `md` container is at most 704px wide.
- The container owns its own `margin` and `padding`. To space it from what sits above or below,
  put the spacing on a wrapper rather than on `className`, where it would fight the container's
  own rules.
