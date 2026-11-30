import { useState } from 'react';
import { Switch } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const CODE = `<Switch
  label="Available for hire"
  checked={isAvailable}
  onChange={(event) => saveAvailability(event.target.checked)}
/>

// Where the page already says what it switches
<Switch label="Show drafts" hideLabel />`;

export default function SwitchDemo(heading: DemoHeading) {
  const [isAvailable, setIsAvailable] = useState(true);

  return (
    <DemoSection
      {...heading}
      description="Turns one thing on or off, at once. It is a native checkbox with the switch role, so it works from the keyboard and its value goes with a form."
      code={CODE}
    >
      <div className={demo.stack}>
        <div className={demo.row}>
          <Switch
            label="Available for hire"
            checked={isAvailable}
            onChange={(event) => setIsAvailable(event.target.checked)}
          />
          <p className={demo.caption}>{isAvailable ? 'Taking new work' : 'Fully booked'}</p>
        </div>
        <div className={demo.row}>
          <Switch label="Email me" />
          <Switch label="Disabled, off" disabled />
          <Switch label="Disabled, on" disabled defaultChecked />
        </div>
      </div>
    </DemoSection>
  );
}
