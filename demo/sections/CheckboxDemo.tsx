import { useState } from 'react';
import { Checkbox } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const SERVICES = ['Web design', 'UI/UX design', 'Consulting', 'Motion graphics'];

const CODE = `<Checkbox label="Send me the newsletter" name="newsletter" />

<fieldset>
  <legend>Services you're interested in</legend>
  {services.map((service) => (
    <Checkbox
      key={service}
      label={service}
      checked={selected.includes(service)}
      onChange={() => toggle(service)}
    />
  ))}
</fieldset>`;

export default function CheckboxDemo(heading: DemoHeading) {
  const [selected, setSelected] = useState<string[]>(['UI/UX design']);

  const toggle = (service: string) =>
    setSelected((current) =>
      current.includes(service)
        ? current.filter((selectedService) => selectedService !== service)
        : [...current, service],
    );

  return (
    <DemoSection
      {...heading}
      description="A native checkbox drawn as a tile that takes the accent when ticked. Click anywhere on a tile, or Tab to it and press Space. A group is named by the legend of its fieldset, and its layout is the app's."
      code={CODE}
    >
      <div className={demo.stack}>
        <fieldset className={demo.fieldset}>
          <legend className={demo.caption}>Services you're interested in</legend>
          <div className={demo.grid}>
            {SERVICES.map((service) => (
              <Checkbox
                key={service}
                label={service}
                checked={selected.includes(service)}
                onChange={() => toggle(service)}
              />
            ))}
          </div>
        </fieldset>
        <div>
          <p className={demo.caption}>Disabled</p>
          <div className={demo.grid}>
            <Checkbox label="Not available" disabled />
            <Checkbox label="Always included" disabled defaultChecked />
          </div>
        </div>
      </div>
    </DemoSection>
  );
}
