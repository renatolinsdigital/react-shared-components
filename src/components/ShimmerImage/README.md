# ShimmerImage

An `<img>` that fills its parent, shows a shimmer while the file loads and fades the picture in,
from a soft blur, once it has decoded. Made for covers and thumbnails.

## Usage

The parent must be positioned and sized, because the image fills it:

```tsx
import { ShimmerImage } from 'rl-react-components';

<div className={styles.cover}>
  <ShimmerImage src={project.coverUrl} alt={project.coverAlt} className={styles.coverImage} />
</div>
```

```scss
.cover {
  position: relative;
  aspect-ratio: 4 / 3;
}
```

## Props

| Prop        | Type        | Default  | Description                                                   |
| ----------- | ----------- | -------- | ------------------------------------------------------------- |
| `src`       | `string`    | required | The image URL.                                                |
| `alt`       | `string`    | required | Describes the picture. Pass `""` for a decorative one.        |
| `fallback`  | `ReactNode` | none     | Shown instead when `src` is empty or fails to load.           |
| `className` | `string`    | none     | Lands on the `<img>` itself, for hover zooms or GSAP targets. |

Every other `<img>` attribute (`srcSet`, `sizes`, `loading`, `decoding`) passes straight through,
except `onLoad`, which the component uses. `onError` is called as it would be on an `<img>`.

## Behaviour

- The image covers its parent (`object-fit: cover`). Override it with `className`.
- The fade runs on a wrapper, never on the `<img>`, so a caller can animate the image's own
  `transform` and `filter` without the two fighting.
- Each `src` is tracked on its own: give a mounted component a new `src` and it shimmers again
  instead of popping in. The shimmer comes back at once, with no fade, so it shows even when the
  new file arrives within milliseconds; only the reveal animates.
- A cached image can finish loading before hydration attaches `onLoad`. The component checks for
  an image that is already complete, so it never shimmers forever after server rendering.
- Visitors who ask for reduced motion get no shimmer sweep and no blur, only the fade.

## When there is no picture

Pass `fallback` and it takes the place of the whole component when `src` is empty, or its file
cannot be loaded. Style it to fill the same parent:

```tsx
<ShimmerImage
  src={project.coverUrl}
  alt={project.coverAlt}
  fallback={<div className={styles.placeholder}>{project.name[0]}</div>}
/>
```

- A new `src` is tried again, even one that failed earlier.
- An image that broke before hydration attached `onError` is caught too.
- Without `fallback`, a broken image keeps shimmering, as before.

## Accessibility

- `alt` is required. Describe the picture, or pass `""` for a decorative one, which screen
  readers skip.
- The shimmer layers are empty boxes with nothing to read.
- The `fallback` replaces the `<img>`, `alt` and all. When the missing picture carried
  information, give the fallback the same words, such as with `role="img"` and `aria-label`.

## Responsive images

This is a plain `<img>`, with no image optimizer behind it. Pass `srcSet` and `sizes` yourself
when responsive images matter, or use a CDN that resizes by URL (the demo asks Unsplash for
`?w=800`).
