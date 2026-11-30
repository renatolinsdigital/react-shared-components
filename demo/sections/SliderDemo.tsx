import { useState } from 'react';
import { Slider } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const CODE = `<Slider
  label="Posts shown on home"
  min={1}
  max={30}
  marks={[1, 10, 20, 30]}
  value={postCount}
  onChange={(event) => setPostCount(Number(event.target.value))}
/>

<Slider label="Opacity" min={0} max={1} step={0.05} defaultValue={0.6}
  formatValue={(share) => \`\${Math.round(share * 100)}%\`} />`;

export default function SliderDemo(heading: DemoHeading) {
  const [postCount, setPostCount] = useState(6);

  return (
    <DemoSection
      {...heading}
      description="Picks a number from a range, on a native range input drawn to the system. It shows the value, in your own words with formatValue, and can print marks under the track."
      code={CODE}
    >
      <div className={demo.stack}>
        <Slider
          label="Posts shown on home"
          min={1}
          max={30}
          marks={[1, 10, 20, 30]}
          value={postCount}
          onChange={(event) => setPostCount(Number(event.target.value))}
        />
        <Slider
          label="Opacity"
          min={0}
          max={1}
          step={0.05}
          defaultValue={0.6}
          formatValue={(share) => `${Math.round(share * 100)}%`}
          hint="Of the backdrop behind a dialog."
        />
        <Slider label="Disabled" defaultValue={35} disabled />
      </div>
    </DemoSection>
  );
}
