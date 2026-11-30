import { useState } from 'react';
import { SegmentedControl } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const LANGUAGES = [
  { value: 'en', label: 'English', lang: 'en' },
  { value: 'pt', label: 'Português', lang: 'pt-BR' },
];

const PERIODS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
];

const CODE = `<SegmentedControl
  label="Editing"
  options={[
    { value: 'en', label: 'English', lang: 'en' },
    { value: 'pt', label: 'Português', lang: 'pt-BR' },
  ]}
  value={editLanguage}
  onChange={setEditLanguage}
/>

<SegmentedControl label="Period" hideLabel options={periods} defaultValue="week" />`;

export default function SegmentedControlDemo(heading: DemoHeading) {
  const [language, setLanguage] = useState('en');

  return (
    <DemoSection
      {...heading}
      description="Picks exactly one of a few options, drawn as the parts of one control. Under it are native radio buttons, so Tab reaches the group once and the arrows pick."
      code={CODE}
    >
      <div className={demo.stack}>
        <div>
          <SegmentedControl
            label="Editing"
            options={LANGUAGES}
            value={language}
            onChange={setLanguage}
          />
          <p className={demo.caption}>Picked: {language}</p>
        </div>
        <div className={demo.row}>
          <SegmentedControl label="Period" hideLabel options={PERIODS} defaultValue="week" />
          <SegmentedControl
            label="Disabled period"
            hideLabel
            options={PERIODS}
            defaultValue="month"
            disabled
          />
        </div>
      </div>
    </DemoSection>
  );
}
