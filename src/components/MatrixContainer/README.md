# MatrixContainer

A wrapper that draws animated katakana rain on a canvas behind its children. The canvas fills the
wrapper, follows its size, and takes config changes live, without restarting.

It matches the standalone [matrix-container](https://github.com/renatolinsdigital/matrix-container)
repo: the same props, defaults, glyphs and algorithm. On top of it, this one is hidden from screen
readers, holds still for readers who prefer reduced motion, has a `paused` switch, and ships
named presets and a quiet backdrop for each colour mode.

## Usage

```tsx
import { MatrixContainer } from 'rl-react-components';

<MatrixContainer
  as="section"
  canvasOpacity={0.3}
  config={{ columnDensity: 0.4, tickMs: 80, fontSize: 20 }}
>
  <h1>Your content here</h1>
</MatrixContainer>
```

With no `config` it draws the defaults: bright green rain, half the columns, at full strength.

### Presets

`MATRIX_PRESETS` holds three looks, each named for the rain it draws. Spread one and change what
you like:

```tsx
import { MATRIX_PRESETS, MatrixContainer } from 'rl-react-components';

<MatrixContainer config={MATRIX_PRESETS.drizzle}>...</MatrixContainer>

const config = useMemo(() => ({ ...MATRIX_PRESETS.storm, color: '0, 220, 255' }), []);
<MatrixContainer config={config}>...</MatrixContainer>
```

| Preset     | Look                                    | Values                                                                                      |
| ---------- | --------------------------------------- | ------------------------------------------------------------------------------------------- |
| `drizzle`  | Sparse, slow, short tails               | `columnDensity: 0.15, tickMs: 250, trailLength: 6, headOpacity: 0.35, trailOpacityMax: 0.1` |
| `downpour` | Every column, fast and faint            | `columnDensity: 1, tickMs: 60, trailLength: 10, headOpacity: 0.2, trailOpacityMax: 0.1`     |
| `storm`    | Long, bright trails at half the density | `columnDensity: 0.45, tickMs: 100, trailLength: 16, headOpacity: 0.9, trailOpacityMax: 0.8` |

Two more looks have names in the demo: **Classic** is the defaults, no `config` at all, and
**Mist** is `MATRIX_THEME_CONFIG` (below).

The three come from the standalone repo's README, where they are Subtle, Default and Dramatic.
Each here also sets `trailOpacityMax`, so the head stays the brightest glyph. Before 2.3.1 they
were named `subtle`, `dense` and `dramatic`.

### Mist: a backdrop that follows the colour mode

Rain behind text has to stay quiet. `MATRIX_THEME_CONFIG` holds a quiet backdrop for each mode
(`'dark'` or `'light'`): 14px glyphs in every column, very faint, in a softened lime on dark and a
deeper green on light. Pass the one for the active mode:

```tsx
const matrixConfig = useMemo(() => MATRIX_THEME_CONFIG[theme], [theme]);
<MatrixContainer config={matrixConfig}>...</MatrixContainer>

// Adjusted, as the demo's footer does
const config = useMemo(
  () => ({ ...MATRIX_THEME_CONFIG[theme], columnDensity: 0.4, tickMs: 80 }),
  [theme],
);
```

### Sizing

The wrapper gets `position: relative; overflow: hidden` and no size. Give it one through
`className` or `style` (a height, a flex or grid cell). The canvas follows through a
`ResizeObserver`.

## Props

| Prop            | Type                    | Default | Description                                                      |
| --------------- | ----------------------- | ------- | ---------------------------------------------------------------- |
| `children`      | `ReactNode`             | none    | Rendered above the canvas.                                       |
| `config`        | `Partial<MatrixConfig>` | none    | Merged over `MATRIX_CONFIG`. Changes apply live. See below.      |
| `canvasOpacity` | `number`                | `1`     | CSS opacity of the canvas, 0 to 1. Multiplies the glyph values.  |
| `paused`        | `boolean`               | `false` | Holds the rain on its current frame; false starts it again.      |
| `as`            | `ElementType`           | `'div'` | The wrapper element, such as `'section'`, `'main'` or `'aside'`. |
| `className`     | `string`                | none    | Added to the wrapper.                                            |
| `style`         | `CSSProperties`         | none    | Inline styles on the wrapper, custom properties included.        |
| `id`            | `string`                | none    | `id` on the wrapper.                                             |
| `ref`           | `Ref<HTMLElement>`      | none    | Forwarded to the wrapper, to measure or focus it.                |

## Config

Defaults, exported as `MATRIX_CONFIG` from `matrixConfig.ts`:

| Field             | Default       | Description                                                          |
| ----------------- | ------------- | -------------------------------------------------------------------- |
| `fontSize`        | `20`          | Glyph size in px, which is also the grid cell size.                  |
| `columnDensity`   | `0.5`         | Chance (0 to 1) that a column carries a stream. 0.25 is one in four. |
| `trailLength`     | `10`          | Rows in the fading tail behind the head glyph.                       |
| `tickMs`          | `50`          | Milliseconds between steps. Lower falls faster.                      |
| `color`           | `'0, 255, 0'` | Glyph colour as an RGB triple, no alpha.                             |
| `headOpacity`     | `1`           | Opacity of the leading glyph, 0 to 1.                                |
| `trailOpacityMax` | `0.8`         | Opacity of the brightest glyph behind the head, 0 to 1.              |
| `chars`           | 55 glyphs     | The glyph pool: 45 full-width katakana and the digits 0 to 9.        |

`config` names only the fields to change; the rest come from the defaults.

### Live config

`config` is merged over the defaults at mount and then kept live. A later change is applied to
the running animation in place: no remount, no new canvas, no flash. That is what lets a slider
drive it.

- `tickMs`, `color`, `headOpacity`, `trailOpacityMax`, `trailLength` and `chars` are read on every
  frame, so a change shows on the next one.
- `fontSize` sets the grid, and `columnDensity` is only read when a column is seeded or rejoins,
  which for a waiting column can be seconds away. A change of either re-seeds the columns at
  once, scattered down the canvas, so it shows immediately instead of trickling in.
- Each change is merged over the defaults again, so a key dropped from `config` falls back to its
  default. (The standalone repo keeps the last value instead.)
- On a still canvas (paused, or reduced motion) a change draws one new frame, so it shows there
  too.

Pass a stable object (a constant, or from `useMemo`): a new object on every render makes the
component merge on every render.

## How it works

- The canvas is a grid of square cells, `fontSize` wide. Each column tracks, in a `drops` array,
  the row of its falling head glyph. A negative row is above the canvas, so streams fall in from
  off screen instead of popping in at the top.
- A `requestAnimationFrame` loop runs at the display's rate but redraws only every `tickMs`. Each
  redraw clears the canvas and paints every visible glyph: the head at `headOpacity`, the tail
  fading from `trailOpacityMax` toward nothing.
- Each glyph is re-picked on every frame, which gives the flicker.
- When a stream's tail leaves the bottom, the column either restarts near the top or waits off
  screen for a while, by `columnDensity`.
- On mount and on a resize, streams start above the canvas and the rain arrives from the top.
- The children render in a layer above the canvas (`position: relative; z-index: 1`), so no
  z-index juggling is needed. The canvas takes no pointer events.
- While still (paused, or with reduced motion), there is no loop: a resize or a config change
  draws one new frame, with the streams scattered over the canvas.
- Unmounting cancels the animation frame and disconnects the observers.

### Trade-offs

- Every visible glyph is redrawn every tick, with no dirty rectangles. That is cheap at usual
  sizes; a very small `fontSize` on a very large canvas means many more glyphs per frame.
- A re-seed sets `canvas.width`, which clears the bitmap. The next frame redraws it, so a change
  reads as an instant re-roll rather than a blank flash.
- The canvas is drawn at CSS pixel size, so on a high-density screen the glyphs are slightly soft.

## Accessibility

- The canvas is decorative and hidden from screen readers (`aria-hidden`). The children over it
  are read as usual.
- For visitors who prefer reduced motion, the rain draws one still frame and stops. It follows the
  setting if it changes while the page is open.
- Motion that runs on its own for more than five seconds should come with a way to pause it
  (WCAG 2.2.2). `paused` is the switch for a control the app provides:

  ```tsx
  const [paused, setPaused] = useState(false);

  <MatrixContainer config={config} paused={paused}>...</MatrixContainer>
  <Button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>
    Pause animation
  </Button>
  ```

- Bright rain behind text costs contrast. Behind reading matter, use `MATRIX_THEME_CONFIG`, the
  `drizzle` preset or a low `canvasOpacity`.

## Colour modes

A canvas cannot read the CSS colour tokens. A caller that knows the active mode passes the colour
in `config`, as `MATRIX_THEME_CONFIG` does.

## Browser support

Recent Chrome, Edge, Firefox and Safari: it needs the Canvas 2D API and `ResizeObserver`.

## Print

The rain is not printed: only the content over it is.
