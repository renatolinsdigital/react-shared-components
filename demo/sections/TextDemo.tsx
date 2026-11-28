import { Text } from 'react-shared-components';
import type { TextSize, TextTone, TextVariant, TextWeight } from 'react-shared-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import { VERSION } from '../site';
import demo from './demo.module.scss';

const CODE = `<Text as="h2" variant="display" size="2xl">Projects</Text>

<Text tone="secondary">
  Twelve case studies, <Text as="span" weight="semibold">newest first</Text>.
</Text>

<Text variant="eyebrow" tone="accent">Case study</Text>
<Text variant="label" tone="secondary">Published</Text>
<Text as="code" variant="mono" size="sm">npm run build</Text>

<Text truncate>One line, then an ellipsis</Text>
<Text truncate={2}>Two lines, then an ellipsis</Text>`;

const ROLES: { variant: TextVariant; sample: string; size?: TextSize; tone?: TextTone }[] = [
  { variant: 'display', sample: 'Shared components', size: 'xl' },
  { variant: 'body', sample: "Every word arrives as a prop, in the page's language." },
  { variant: 'label', sample: 'Published', tone: 'secondary' },
  { variant: 'eyebrow', sample: 'Case study', tone: 'accent' },
  { variant: 'mono', sample: 'npm run build', size: 'sm' },
];

const SCALE: { size: TextSize; rem: string }[] = [
  { size: 'xs', rem: '0.75rem' },
  { size: 'sm', rem: '0.875rem' },
  { size: 'base', rem: '1rem' },
  { size: 'md', rem: '1.125rem' },
  { size: 'lg', rem: '1.25rem' },
  { size: 'xl', rem: '1.5rem' },
  { size: '2xl', rem: '2rem' },
  { size: '3xl', rem: '2.5rem' },
  { size: '4xl', rem: '3.5rem' },
  { size: '5xl', rem: '5rem' },
];

const WEIGHTS: TextWeight[] = ['regular', 'medium', 'semibold', 'bold'];

const TONES: TextTone[] = [
  'default',
  'secondary',
  'muted',
  'accent',
  'danger',
  'success',
  'warning',
  'info',
];

export default function TextDemo(heading: DemoHeading) {
  return (
    <DemoSection
      {...heading}
      description={
        <>
          Text in the system&apos;s type roles, sizes, weights and tones. <code>as</code> picks the
          element for its meaning; the other props pick the look, so a <code>&lt;p&gt;</code> and an{' '}
          <code>&lt;h2&gt;</code> look alike until told otherwise.
        </>
      }
      code={CODE}
    >
      <div className={demo.stack}>
        <div>
          <p className={demo.caption}>Roles: the variant picks the font, case and spacing</p>
          <ul className={demo.specimenList}>
            {ROLES.map(({ variant, sample, size, tone }) => (
              <li key={variant}>
                <span className={demo.propKey}>{variant}</span>
                <Text variant={variant} size={size} tone={tone}>
                  {sample}
                </Text>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={demo.caption}>The scale, xs to 5xl: long lines stop at an ellipsis</p>
          <ul className={demo.typeScale}>
            {SCALE.map(({ size, rem }) => (
              <li key={size}>
                <span className={demo.propKey}>{size}</span>
                <Text as="span" variant="mono" size="xs" tone="secondary">
                  {rem}
                </Text>
                <Text variant="display" size={size} truncate>
                  Shared components
                </Text>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={demo.caption}>Weight and italic</p>
          <div className={demo.row}>
            {WEIGHTS.map((weight) => (
              <Text key={weight} as="span" size="lg" weight={weight}>
                {weight}
              </Text>
            ))}
            <Text as="span" size="lg" italic>
              italic
            </Text>
          </div>
        </div>

        <div>
          <p className={demo.caption}>Tones: one colour token each, switch the mode to compare</p>
          <div className={demo.row}>
            {TONES.map((tone) => (
              <Text key={tone} as="span" variant="label" tone={tone}>
                {tone}
              </Text>
            ))}
          </div>
        </div>

        <div>
          <p className={demo.caption}>Inside other text, a span takes the size around it</p>
          <Text size="md" tone="secondary">
            Install a release by its tag, such as{' '}
            <Text as="code" variant="mono" tone="accent">
              v{VERSION}
            </Text>
            , then import the stylesheet{' '}
            <Text as="strong" weight="semibold" tone="default">
              once
            </Text>
            , at the root.{' '}
            <Text as="em" italic>
              Nothing renders right without it.
            </Text>
          </Text>
        </div>

        <div>
          <p className={demo.caption}>Truncation: one line, or a number of lines</p>
          <div className={demo.truncateBox}>
            <Text weight="semibold" truncate>
              A title far too long for the narrow column it sits in
            </Text>
            <Text size="sm" tone="secondary" truncate={2}>
              A description that runs on for longer than two lines would allow, so the rest of it is
              cut, and an ellipsis ends the second line.
            </Text>
          </div>
        </div>
      </div>
    </DemoSection>
  );
}
