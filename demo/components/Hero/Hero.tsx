import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  Button,
  MATRIX_THEME_CONFIG,
  MatrixContainer,
  OrbitalDots,
  Tag,
  TextInput,
  useRotatingMessage,
  useToast,
} from 'react-shared-components';
import type { MatrixConfig, OrbitalDotsConfig } from 'react-shared-components';
import { OVERVIEW_ID } from '../../demos';
import { INSTALL_COMMAND, INSTALL_SPEC, REPO_URL, VERSION } from '../../site';
import { ACCENT_RGB, useDemoTheme } from '../../theme';
import type { Theme } from '../../theme';
import CopyButton from '../CopyButton';
import Icon from '../Icon';
import styles from './Hero.module.scss';

const BACKGROUND_DOTS: Partial<OrbitalDotsConfig> = {
  dotCount: 44,
  maxLineDistance: 130,
  speed: 0.22,
  lineOpacity: 0.22,
  glowBlur: 8,
  showOrbitRing: false,
  showSymbols: false,
};

const STACK = ['React', 'TypeScript', 'SCSS', 'Vitest', 'Vite'];

const CANVAS_FACTS = ['Drawn on a canvas', 'Coloured through props', 'Resizes with its box'];

// The rain is an ambient background by default; in this small showcase card it can be bolder
const SHOWCASE_RAIN: Record<Theme, Partial<MatrixConfig>> = {
  dark: { columnDensity: 0.6, fontSize: 13, headOpacity: 0.55, trailOpacityMax: 0.24 },
  light: { columnDensity: 0.6, fontSize: 13, headOpacity: 0.7, trailOpacityMax: 0.36 },
};

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

/** A sign-up form made of TextInput, Button and useToast, as an app would build one. */
function SignUpCard() {
  const { addToast } = useToast();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email)) {
      setError('Enter an address like ada@example.com');
      return;
    }
    setError(undefined);
    setEmail('');
    addToast('Subscribed! This is a demo, so nothing was sent.');
  };

  return (
    <form className={`${styles.card} ${styles.formCard}`} onSubmit={subscribe} noValidate>
      <p className={styles.cardEyebrow}>TextInput · Button · useToast</p>
      <p className={styles.cardTitle}>Get the release notes</p>
      <TextInput
        label="Email"
        type="email"
        placeholder="ada@example.com"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          if (error) setError(undefined);
        }}
        error={error}
      />
      <Button type="submit" fullWidth>
        Subscribe
      </Button>
    </form>
  );
}

/** Toggle tags with a live count. */
function StackCard() {
  const [picked, setPicked] = useState<string[]>(['React', 'TypeScript']);

  const toggle = (name: string) =>
    setPicked((current) =>
      current.includes(name) ? current.filter((entry) => entry !== name) : [...current, name],
    );

  return (
    <div className={`${styles.card} ${styles.stackCard}`}>
      <p className={styles.cardEyebrow}>Tag</p>
      <p className={styles.cardTitle}>Pick your stack</p>
      <div className={styles.tagRow} role="group" aria-label="Stack">
        {STACK.map((name) => (
          <Tag
            key={name}
            label={name}
            active={picked.includes(name)}
            onClick={() => toggle(name)}
          />
        ))}
      </div>
      <p className={styles.cardNote}>
        {picked.length} of {STACK.length} selected
      </p>
    </div>
  );
}

/** Matrix rain with a rotating status line on top. */
function CanvasCard() {
  const theme = useDemoTheme();
  const { message, isFading } = useRotatingMessage(CANVAS_FACTS, 2600);
  const config = useMemo(
    () => ({ ...MATRIX_THEME_CONFIG[theme], ...SHOWCASE_RAIN[theme] }),
    [theme],
  );

  return (
    <MatrixContainer config={config} className={`${styles.card} ${styles.canvasCard}`}>
      <div className={styles.canvasContent}>
        <p className={styles.cardEyebrow}>MatrixContainer · useRotatingMessage</p>
        <p className={styles.canvasTitle}>
          Canvas
          <br />
          effects
        </p>
        <p className={`${styles.statusPill} ${isFading ? styles.fading : ''}`}>
          <span className={styles.statusDot} aria-hidden="true" />
          {message}
        </p>
      </div>
    </MatrixContainer>
  );
}

export default function Hero() {
  const theme = useDemoTheme();
  // OrbitalDots reads its config once, so a mode switch remounts it with the new accent
  const dotsConfig = useMemo(() => ({ ...BACKGROUND_DOTS, color: ACCENT_RGB[theme] }), [theme]);

  return (
    <OrbitalDots
      key={theme}
      id="top"
      config={dotsConfig}
      canvasOpacity={0.55}
      className={styles.hero}
    >
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.badge}>
            <span className={styles.version}>v{VERSION}</span>
            React 19 · TypeScript · MIT
          </p>
          <h1 className={styles.title}>
            React components that <span className={styles.gradient}>know nothing</span> about your
            app.
          </h1>
          <p className={styles.lede}>
            Form fields, layout, Markdown, toasts and canvas effects. One theme with a dark and a
            light mode, from CSS custom properties, types for every prop, and not one word of
            built-in text: every label arrives as a prop, in any language.
          </p>
          <div className={styles.actions}>
            <a className={`${styles.action} ${styles.primary}`} href={`#${OVERVIEW_ID}`}>
              Browse components
              <Icon name="arrowRight" size={16} />
            </a>
            <a
              className={`${styles.action} ${styles.secondary}`}
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="code" size={16} />
              Source on GitHub
            </a>
          </div>
          <div className={styles.install}>
            <code className={styles.command}>
              <span className={styles.prompt} aria-hidden="true">
                $
              </span>
              npm install <span className={styles.spec}>{INSTALL_SPEC}</span>
            </code>
            <CopyButton text={INSTALL_COMMAND} label="Copy the install command" />
          </div>
        </div>

        <div className={styles.collage}>
          <SignUpCard />
          <CanvasCard />
          <StackCard />
        </div>
      </div>
    </OrbitalDots>
  );
}
