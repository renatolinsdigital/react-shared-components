import { Button, Card, ICON_NAMES, Icon, Text } from 'rl-react-components';
import type { TextTone } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const CODE = `import { Button, Card, Icon } from 'rl-react-components';

// The words give the name; the icon only decorates
<Card icon={<Icon name="bell" />} title="Toast" description="Stacked, timed notifications." />

<Button type="button" variant="secondary">
  <Icon name="bell" size={16} /> Notify me
</Button>

// An icon alone needs a name of its own
<Button type="button" variant="ghost" aria-label="Notifications">
  <Icon name="bell" />
</Button>`;

const SIZES: { size: number; label: string }[] = [
  { size: 13, label: '13px, with a group title' },
  { size: 15, label: '15px, with a nav link' },
  { size: 18, label: "18px, in a card's tile" },
  { size: 24, label: '24px, on its own' },
];

const TONES: TextTone[] = ['default', 'secondary', 'accent', 'success', 'danger'];

export default function IconDemo(heading: DemoHeading) {
  return (
    <DemoSection
      {...heading}
      description={
        <>
          A small set of line icons, drawn to the rules the design system sets: a 24px grid, a 1.7
          stroke in <code>currentColor</code>, round ends, no fill. An app can add icons of its own
          drawn the same way: every <code>icon</code> prop takes any React element.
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
