import { Card, Tag } from 'react-shared-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import Icon from '../components/Icon';
import demo from './demo.module.scss';

const CODE = `<Card
  href="#markdown"
  icon={<DocumentIcon />}
  eyebrow="Content"
  title="Markdown"
  description="Renders Markdown safely, with GitHub tables."
/>

<Card title="Our stack" description="No href: plain content." headingLevel={4}>
  <Tag label="React" />
</Card>`;

export default function CardDemo(heading: DemoHeading) {
  return (
    <DemoSection
      {...heading}
      description={
        <>
          A surface with a title, and optionally an icon, an eyebrow and a description. With{' '}
          <code>href</code> the whole card is a link that lifts, glows under the pointer and shows
          an arrow; <code>as</code> takes a router&apos;s link instead. The overview above is made
          of these.
        </>
      }
      code={CODE}
    >
      <div className={demo.stack}>
        <div>
          <p className={demo.caption}>Links: hover one, or tab to it</p>
          <div className={demo.grid}>
            <Card
              href="#markdown"
              icon={<Icon name="document" size={18} />}
              eyebrow="Content"
              title="Markdown"
              description="Renders Markdown safely, with GitHub tables."
            />
            <Card
              href="#toast"
              icon={<Icon name="bell" size={18} />}
              eyebrow="Feedback"
              title="Toast"
              description="Stacked, timed notifications from useToast()."
            />
            <Card
              href="#orbital-dots"
              icon={<Icon name="sparkle" size={18} />}
              eyebrow="Canvas effects"
              title="OrbitalDots"
              description="A drifting particle network behind its children."
            />
          </div>
        </div>
        <div>
          <p className={demo.caption}>Plain content, with children</p>
          <div className={demo.grid}>
            <Card
              title="Our stack"
              description="No href: plain content, with no hover effect."
              headingLevel={4}
            >
              <div className={demo.row}>
                <Tag label="React" />
                <Tag label="TypeScript" />
                <Tag label="SCSS" />
              </div>
            </Card>
            <Card
              eyebrow="Changelog"
              title="Every release, newest first"
              description="An eyebrow without an icon sits at the top left."
              headingLevel={4}
            />
          </div>
        </div>
      </div>
    </DemoSection>
  );
}
