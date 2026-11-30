import { useState } from 'react';
import { Select } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const SERVICE_OPTIONS = [
  { value: 'website', label: 'Website' },
  { value: 'branding', label: 'Branding' },
  { value: 'motion', label: 'Motion design' },
];

const CODE = `<Select
  label="Service"
  hint="You can change it later"
  placeholder="Select a service..."
  options={[
    { value: 'website', label: 'Website' },
    { value: 'branding', label: 'Branding' },
    { value: 'motion', label: 'Motion design' },
  ]}
  value={service}
  onChange={(event) => setService(event.target.value)}
/>

// A field that always has a value takes no placeholder, so it has no empty option
<Select label="Contract" options={contracts} value={contract} onChange={changeContract} />`;

const CONTRACT_OPTIONS = [
  { value: 'full-time', label: 'Full-time' },
  { value: 'freelance', label: 'Freelance' },
];

export default function SelectDemo(heading: DemoHeading) {
  const [service, setService] = useState('');
  const [contract, setContract] = useState('full-time');
  const selectedLabel = SERVICE_OPTIONS.find((option) => option.value === service)?.label;

  return (
    <DemoSection
      {...heading}
      description="A labelled native select. A placeholder becomes an empty first option, so nothing is picked until the visitor picks it; without one the field always has a value."
      code={CODE}
    >
      <div className={demo.stack}>
        <Select
          label="Service"
          hint="You can change it later"
          placeholder="Select a service..."
          options={SERVICE_OPTIONS}
          value={service}
          onChange={(event) => setService(event.target.value)}
        />
        <p className={demo.caption}>Selected: {selectedLabel ?? 'nothing yet'}</p>
        <Select
          label="Contract"
          options={CONTRACT_OPTIONS}
          value={contract}
          onChange={(event) => setContract(event.target.value)}
        />
      </div>
    </DemoSection>
  );
}
