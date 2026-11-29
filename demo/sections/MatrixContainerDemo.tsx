import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import {
  Button,
  MATRIX_CONFIG,
  MATRIX_PRESETS,
  MATRIX_THEME_CONFIG,
  MatrixContainer,
  Tag,
} from 'rl-react-components';
import type { MatrixConfig } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import { useDemoTheme } from '../theme';
import demo from './demo.module.scss';

type Numbers = Pick<
  MatrixConfig,
  'fontSize' | 'columnDensity' | 'trailLength' | 'tickMs' | 'headOpacity' | 'trailOpacityMax'
>;

const NUMBER_KEYS: (keyof Numbers)[] = [
  'fontSize',
  'columnDensity',
  'trailLength',
  'tickMs',
  'headOpacity',
  'trailOpacityMax',
];

function numbersOf(config: Partial<MatrixConfig>): Numbers {
  const merged = { ...MATRIX_CONFIG, ...config };
  return Object.fromEntries(NUMBER_KEYS.map((key) => [key, merged[key]])) as Numbers;
}

// Gem colours spread around the wheel, as in the standalone repo's demo. Peridot is the page's own
// green, from MATRIX_THEME_CONFIG: a soft lime in dark mode, a deeper green in light mode.
const COLOURS = [
  { key: 'peridot', label: 'Peridot', rgb: null },
  { key: 'emerald', label: 'Emerald', rgb: '0, 255, 0' },
  { key: 'turquoise', label: 'Turquoise', rgb: '0, 220, 255' },
  { key: 'sapphire', label: 'Sapphire', rgb: '0, 128, 255' },
  { key: 'amethyst', label: 'Amethyst', rgb: '178, 0, 255' },
  { key: 'ruby', label: 'Ruby', rgb: '255, 40, 40' },
  { key: 'spinel', label: 'Spinel', rgb: '255, 79, 163' },
  { key: 'amber', label: 'Amber', rgb: '255, 176, 0' },
  { key: 'citrine', label: 'Citrine', rgb: '255, 215, 0' },
] as const;

type ColourKey = (typeof COLOURS)[number]['key'];

const KATAKANA = MATRIX_CONFIG.chars.filter((glyph) => !/\d/.test(glyph)).join('');

const GLYPH_SETS = [
  { key: 'default', label: 'Katakana and digits', text: null },
  { key: 'katakana', label: 'Katakana', text: KATAKANA },
  { key: 'binary', label: 'Binary', text: '01' },
  { key: 'hex', label: 'Hex', text: '0123456789ABCDEF' },
  { key: 'latin', label: 'Latin', text: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' },
  { key: 'code', label: 'Code', text: '{}[]()<>/=+*;:' },
] as const;

type GlyphKey = (typeof GLYPH_SETS)[number]['key'];

// tickMs is a delay, so a smaller value falls faster. The speed slider runs the other way
// (right is faster) and maps back: its value is FASTEST + SLOWEST - tickMs.
const TICK_MS_FASTEST = 20;
const TICK_MS_SLOWEST = 300;

const round = (value: number) => String(Math.round(value * 100) / 100);

interface Snippet {
  numbers: Numbers;
  color: string;
  glyphText: string | null;
  canvasOpacity: number;
  paused: boolean;
}

/** The code for what the panel shows: only the fields that differ from the defaults. */
function snippetFor({ numbers, color, glyphText, canvasOpacity, paused }: Snippet): string {
  const lines: string[] = [];
  for (const key of NUMBER_KEYS) {
    if (numbers[key] !== MATRIX_CONFIG[key]) lines.push(`  ${key}: ${round(numbers[key])},`);
  }
  if (color !== MATRIX_CONFIG.color) lines.push(`  color: '${color}',`);
  if (glyphText) lines.push(`  chars: Array.from('${glyphText}'),`);

  const props = ['as="section"'];
  if (lines.length > 0) props.push('config={RAIN}');
  if (canvasOpacity !== 1) props.push(`canvasOpacity={${round(canvasOpacity)}}`);
  if (paused) props.push('paused');

  const declaration =
    lines.length > 0
      ? `// Outside the component, so the object stays the same between renders\nconst RAIN = {\n${lines.join('\n')}\n};\n\n`
      : '// No config: the defaults\n';

  return `${declaration}<MatrixContainer ${props.join(' ')}>
  <h4>Content sits above the rain</h4>
</MatrixContainer>`;
}

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  valueText?: string;
}

function Slider({ label, value, min, max, step, onChange, valueText }: SliderProps) {
  return (
    <label className={demo.slider}>
      {label}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={valueText}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

export default function MatrixContainerDemo(heading: DemoHeading) {
  const theme = useDemoTheme();
  const [numbers, setNumbers] = useState<Numbers>(() => numbersOf({}));
  const [colourKey, setColourKey] = useState<ColourKey>('peridot');
  const [glyphKey, setGlyphKey] = useState<GlyphKey>('default');
  const [canvasOpacity, setCanvasOpacity] = useState(1);
  const [paused, setPaused] = useState(false);

  const colourLabelId = useId();
  const glyphsLabelId = useId();
  const stageRef = useRef<HTMLElement>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  // The forwarded ref reaches the wrapper, so the page can measure it as it is resized
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() =>
      setSize({ width: stage.offsetWidth, height: stage.offsetHeight }),
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const modeColour = MATRIX_THEME_CONFIG[theme].color ?? MATRIX_CONFIG.color;
  const color = COLOURS.find((colour) => colour.key === colourKey)?.rgb ?? modeColour;
  const glyphText = GLYPH_SETS.find((set) => set.key === glyphKey)?.text ?? null;

  // Memoised so the running animation only hears about real changes
  const config = useMemo<Partial<MatrixConfig>>(
    () => ({ ...numbers, color, ...(glyphText ? { chars: Array.from(glyphText) } : {}) }),
    [numbers, color, glyphText],
  );

  const code = useMemo(
    () => snippetFor({ numbers, color, glyphText, canvasOpacity, paused }),
    [numbers, color, glyphText, canvasOpacity, paused],
  );

  const setNumber = (key: keyof Numbers) => (value: number) =>
    setNumbers((current) => ({ ...current, [key]: value }));

  const applyLook = (look: Partial<MatrixConfig>, nextColour?: ColourKey) => {
    setNumbers(numbersOf(look));
    if (nextColour) setColourKey(nextColour);
  };

  // Each look is named for the rain it draws. Classic is the defaults; Mist is the page's backdrop.
  const looks = [
    {
      name: 'Classic',
      apply: () => {
        applyLook({}, 'emerald');
        setGlyphKey('default');
        setCanvasOpacity(1);
      },
    },
    { name: 'Drizzle', apply: () => applyLook(MATRIX_PRESETS.drizzle) },
    { name: 'Downpour', apply: () => applyLook(MATRIX_PRESETS.downpour) },
    { name: 'Storm', apply: () => applyLook(MATRIX_PRESETS.storm) },
    { name: 'Mist', apply: () => applyLook(MATRIX_THEME_CONFIG[theme], 'peridot') },
  ];

  return (
    <DemoSection
      {...heading}
      description={
        <>
          Katakana rain on a canvas behind its children. Every control below changes{' '}
          <code>config</code>, and the running animation takes it at once, with no restart. Start
          from a look: Classic is the defaults, Drizzle, Downpour and Storm are{' '}
          <code>MATRIX_PRESETS</code>, and Mist is <code>MATRIX_THEME_CONFIG</code> for this mode.
          Then pick a colour and glyphs and tune the numbers; the code follows. Drag the corner of
          the box to resize it.
        </>
      }
      code={code}
    >
      <div className={demo.stack}>
        <MatrixContainer
          as="section"
          ref={stageRef}
          config={config}
          canvasOpacity={canvasOpacity}
          paused={paused}
          className={`${demo.effectBox} ${demo.matrixStage}`}
        >
          <div className={demo.effectContent}>
            <div className={demo.matrixCard}>
              <h4>Content sits above the rain</h4>
              <p>
                A <code>section</code>
                {size ? `, ${size.width} × ${size.height} px, ` : ' '}
                measured through the forwarded ref. The canvas follows its size.
              </p>
            </div>
          </div>
        </MatrixContainer>

        <div>
          <p className={demo.caption}>Start from</p>
          <div className={demo.row}>
            {looks.map((look) => (
              <Button
                key={look.name}
                type="button"
                variant="secondary"
                size="small"
                onClick={look.apply}
              >
                {look.name}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <p className={demo.caption} id={colourLabelId}>
            Colour
          </p>
          <div className={demo.swatchRow} role="group" aria-labelledby={colourLabelId}>
            {COLOURS.map((colour) => (
              <span
                key={colour.key}
                className={demo.swatch}
                style={{ '--swatch': `rgb(${colour.rgb ?? modeColour})` } as CSSProperties}
              >
                <Tag
                  label={colour.label}
                  active={colourKey === colour.key}
                  onClick={() => setColourKey(colour.key)}
                />
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className={demo.caption} id={glyphsLabelId}>
            Glyphs
          </p>
          <div className={demo.row} role="group" aria-labelledby={glyphsLabelId}>
            {GLYPH_SETS.map((set) => (
              <Tag
                key={set.key}
                label={set.label}
                active={glyphKey === set.key}
                onClick={() => setGlyphKey(set.key)}
              />
            ))}
          </div>
        </div>

        <div className={demo.grid}>
          <Slider
            label={`Column density: ${round(numbers.columnDensity)}`}
            value={numbers.columnDensity}
            min={0.05}
            max={1}
            step={0.05}
            onChange={setNumber('columnDensity')}
          />
          <Slider
            label={`Speed: ${numbers.tickMs} ms per row`}
            value={TICK_MS_FASTEST + TICK_MS_SLOWEST - numbers.tickMs}
            min={TICK_MS_FASTEST}
            max={TICK_MS_SLOWEST}
            step={10}
            valueText={`${numbers.tickMs} milliseconds per row`}
            onChange={(value) => setNumber('tickMs')(TICK_MS_FASTEST + TICK_MS_SLOWEST - value)}
          />
          <Slider
            label={`Font size: ${numbers.fontSize}px`}
            value={numbers.fontSize}
            min={10}
            max={32}
            step={1}
            onChange={setNumber('fontSize')}
          />
          <Slider
            label={`Trail length: ${numbers.trailLength} rows`}
            value={numbers.trailLength}
            min={2}
            max={30}
            step={1}
            onChange={setNumber('trailLength')}
          />
          <Slider
            label={`Head opacity: ${round(numbers.headOpacity)}`}
            value={numbers.headOpacity}
            min={0}
            max={1}
            step={0.05}
            onChange={setNumber('headOpacity')}
          />
          <Slider
            label={`Trail opacity: ${round(numbers.trailOpacityMax)}`}
            value={numbers.trailOpacityMax}
            min={0}
            max={1}
            step={0.05}
            onChange={setNumber('trailOpacityMax')}
          />
          <Slider
            label={`Canvas opacity: ${round(canvasOpacity)}`}
            value={canvasOpacity}
            min={0}
            max={1}
            step={0.05}
            onChange={setCanvasOpacity}
          />
        </div>

        <div className={demo.row}>
          <Button
            type="button"
            variant="secondary"
            size="small"
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
          >
            Pause the rain
          </Button>
        </div>
      </div>
    </DemoSection>
  );
}
