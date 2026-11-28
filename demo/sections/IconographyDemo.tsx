import { Button, Card, Text } from 'react-shared-components';
import type { TextTone } from 'react-shared-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import Icon, { ICON_NAMES } from '../components/Icon';
import demo from './demo.module.scss';

const CODE = `// Drawn on a 24px grid, in the colour of the text around it
function BellIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4Z" />
      <path d="M10 21h4" />
    </svg>
  );
}

// The words give the name; the icon only decorates
<Card icon={<BellIcon />} title="Toast" description="Stacked, timed notifications." />

<Button type="button" variant="secondary">
  <BellIcon size={16} /> Notify me
</Button>

// An icon alone needs a name of its own
<Button type="button" variant="ghost" aria-label="Notifications">
  <BellIcon />
</Button>`;

const SIZES: { size: number; label: string }[] = [
  { size: 13, label: '13px, with a group title' },
  { size: 15, label: '15px, with a nav link' },
  { size: 18, label: "18px, in a card's tile" },
  { size: 24, label: '24px, on its own' },
];

const TONES: TextTone[] = ['default', 'secondary', 'accent', 'success', 'danger'];

export default function IconographyDemo(heading: DemoHeading) {
  return (
    <DemoSection
      {...heading}
      description={
        <>
          The library ships no icon set: the app brings its own, and passes it as a prop. These are
          the demo page&apos;s icons, drawn to the rules the design system sets: a 24px grid, a 1.7
          stroke in <code>currentColor</code>, round ends, no fill.
        </>
      }
      code={CODE}
    >
      <div className={demo.stack}>
        <div>
          <p className={demo.caption}>One set, drawn one way</p>
          <ul className={demo.iconGrid}>
            {ICON_NAMES.map((name) => (
              <li key={name} className={demo.iconTile}>
                <Icon name={name} size={24} />
                <Text as="span" variant="mono" size="xs" tone="secondary" truncate>
                  {name}
                </Text>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={demo.caption}>Sized to the text beside it</p>
          <div className={demo.row}>
            {SIZES.map(({ size, label }) => (
              <span key={size} className={demo.iconPair}>
                <Icon name="bell" size={size} />
                <Text as="span" size="sm" tone="secondary">
                  {label}
                </Text>
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className={demo.caption}>Coloured by the text: currentColor follows the tone</p>
          <div className={demo.row}>
            {TONES.map((tone) => (
              <Text key={tone} as="span" variant="label" tone={tone} className={demo.iconPair}>
                <Icon name="check" size={16} />
                {tone}
              </Text>
            ))}
          </div>
        </div>

        <div>
          <p className={demo.caption}>In the components: the words name it, the icon decorates</p>
          <div className={demo.grid}>
            <Card
              icon={<Icon name="bell" size={18} />}
              eyebrow="Feedback"
              title="Toast"
              description="Stacked, timed notifications."
            />
            <div className={demo.row}>
              <Button type="button" variant="secondary">
                <Icon name="bell" size={16} /> Notify me
              </Button>
              <Button type="button" variant="ghost" aria-label="Notifications">
                <Icon name="bell" size={18} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DemoSection>
  );
}
