import { useState } from 'react';
import { Icon, IconButton } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const CODE = `<IconButton label="Copy the link" icon={<Icon name="copy" />} onClick={copyLink} />

<IconButton variant="danger" label="Delete the note" icon={<CloseIcon />} onClick={remove} />

<IconButton label="Delete React" title="Still in use" disabled icon={<CloseIcon />} />`;

const CLOSE_ICON = (
  <svg
    width={18}
    height={18}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export default function IconButtonDemo(heading: DemoHeading) {
  const [lastAction, setLastAction] = useState('nothing yet');

  return (
    <DemoSection
      {...heading}
      description="A button that shows only an icon. Its label is required: it names the button for screen readers and is the tooltip. The danger variant turns red on hover."
      code={CODE}
    >
      <div className={demo.stack}>
        <div className={demo.row}>
          <IconButton
            label="Copy the link"
            icon={<Icon name="copy" />}
            onClick={() => setLastAction('copy the link')}
          />
          <IconButton
            variant="danger"
            label="Delete the note"
            icon={CLOSE_ICON}
            onClick={() => setLastAction('delete the note')}
          />
          <IconButton label="Delete React" title="Still in use" disabled icon={CLOSE_ICON} />
        </div>
        <p className={demo.caption}>Last pressed: {lastAction}</p>
      </div>
    </DemoSection>
  );
}
