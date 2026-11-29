/**
 * Matrix rain effect: configuration
 *
 * All visual parameters for the falling-glyph animation. A `config` prop on
 * <MatrixContainer> overrides any of them, and changes to it apply live.
 * The defaults and the presets follow the standalone matrix-container repo.
 */
export interface MatrixConfig {
  /** Font size in px, which is also the width and height of a grid cell */
  fontSize: number;
  /**
   * Probability (0 to 1) that a column is active and has a falling stream.
   * 0.25 means one column in four. Lower reads sparser, airier.
   */
  columnDensity: number;
  /** Number of rows in the fading tail behind the head glyph */
  trailLength: number;
  /**
   * Milliseconds between each one-row advancement. Higher means a slower
   * fall: at 50 ms and 20 px rows, a stream crosses 800 px in 2 s.
   */
  tickMs: number;
  /** The glyph colour as an RGB triple with no alpha, such as '0, 255, 0' */
  color: string;
  /** Opacity of the leading (brightest) glyph, 0 to 1 */
  headOpacity: number;
  /** Maximum opacity of the glyph immediately behind the head, 0 to 1 */
  trailOpacityMax: number;
  /** Glyph pool; one is picked at random for every cell drawn */
  chars: string[];
}

export const MATRIX_CONFIG: MatrixConfig = {
  fontSize: 20,
  columnDensity: 0.5,
  trailLength: 10,
  tickMs: 50,
  color: '0, 255, 0',
  headOpacity: 1,
  trailOpacityMax: 0.8,
  // 45 full-width katakana and the ten digits
  chars: Array.from(
    'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789',
  ),
};

/** The names of the looks in `MATRIX_PRESETS`, each a kind of rain. */
export type MatrixPresetName = 'drizzle' | 'downpour' | 'storm';

/**
 * Ready-made looks, merged over the defaults like any other `config`, and
 * named for the rain they draw. Spread one and add to it:
 * `{ ...MATRIX_PRESETS.drizzle, color: '0, 220, 255' }`. Each sets its own
 * trail opacity, so the head stays the brightest glyph.
 */
export const MATRIX_PRESETS: Record<MatrixPresetName, Partial<MatrixConfig>> = {
  /** Sparse, slow, with a short tail: a backdrop that barely moves */
  drizzle: {
    columnDensity: 0.15,
    tickMs: 250,
    trailLength: 6,
    headOpacity: 0.35,
    trailOpacityMax: 0.1,
  },
  /** Every column, fast and faint: a texture rather than a show */
  downpour: {
    columnDensity: 1,
    tickMs: 60,
    trailLength: 10,
    headOpacity: 0.2,
    trailOpacityMax: 0.1,
  },
  /** Long, bright trails at half the density: the boldest look */
  storm: {
    columnDensity: 0.45,
    tickMs: 100,
    trailLength: 16,
    headOpacity: 0.9,
    trailOpacityMax: 0.8,
  },
};

/**
 * Mist: a quiet backdrop for each colour mode, for rain that sits behind text, for a
 * caller that knows the active mode. Smaller, denser and much fainter than the
 * defaults. Dark mode takes a lime softened toward green; light mode a deeper
 * green, drawn stronger, because dark glyphs on a light page read much fainter
 * than light ones on black at the same opacity.
 */
export const MATRIX_THEME_CONFIG: Record<'dark' | 'light', Partial<MatrixConfig>> = {
  dark: {
    fontSize: 14,
    columnDensity: 1,
    tickMs: 60,
    color: '210,255,120',
    headOpacity: 0.2,
    trailOpacityMax: 0.1,
  },
  light: {
    fontSize: 14,
    columnDensity: 1,
    tickMs: 60,
    color: '56,142,0',
    headOpacity: 0.42,
    trailOpacityMax: 0.24,
  },
};
