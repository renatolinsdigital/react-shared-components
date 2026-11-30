import { Button } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const CODE = `<Button>Save project</Button>
<Button variant="secondary">Preview</Button>
<Button variant="ghost">Cancel</Button>
<Button variant="danger">Delete</Button>

<Button size="small">Small</Button>
<Button size="large">Large</Button>
<Button fullWidth type="submit">Send message</Button>

// With href it is a link that looks like a button; as renders it through a router's link
<Button href="#text-input">Go to TextInput</Button>
<Button as={AppLink} href="/contact">Start a project</Button>`;

export default function ButtonDemo(heading: DemoHeading) {
  return (
    <DemoSection
      {...heading}
      description="A native button in four variants and three sizes. With href it is a link that looks the same, so an action that goes somewhere is one control. Disabled, it is dimmed and has no hover look. Every other button attribute (type, onClick, aria-*) passes straight through."
      code={CODE}
    >
      <div className={demo.stack}>
        <div className={demo.row}>
          <Button type="button">Save project</Button>
          <Button type="button" variant="secondary">
            Preview
          </Button>
          <Button type="button" variant="ghost">
            Cancel
          </Button>
          <Button type="button" variant="danger">
            Delete
          </Button>
        </div>
        <div className={demo.row}>
          <Button type="button" size="small">
            Small
          </Button>
          <Button type="button">Medium</Button>
          <Button type="button" size="large">
            Large
          </Button>
        </div>
        <Button type="button" fullWidth>
          Send message
        </Button>
        <div>
          <p className={demo.caption}>Disabled</p>
          <div className={demo.row}>
            <Button type="button" disabled>
              Saving…
            </Button>
            <Button type="button" variant="secondary" disabled>
              Preview
            </Button>
            <Button type="button" variant="ghost" disabled>
              Cancel
            </Button>
            <Button type="button" variant="danger" disabled>
              Delete
            </Button>
          </div>
        </div>
        <div>
          <p className={demo.caption}>As a link, beside a button of the same size</p>
          <div className={demo.row}>
            <Button href="#text-input">Go to TextInput</Button>
            <Button type="button" variant="secondary">
              A real button
            </Button>
            <Button href="#text-input" variant="secondary">
              A link
            </Button>
            <Button href="#text-input" variant="ghost" disabled>
              A disabled link
            </Button>
          </div>
        </div>
      </div>
    </DemoSection>
  );
}
