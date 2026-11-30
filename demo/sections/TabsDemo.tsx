import { useState } from 'react';
import { Icon, Tabs } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const SECTIONS = [
  {
    id: 'profile',
    label: 'Profile',
    icon: <Icon name="book" size={15} />,
    content: <p>Your headline, a summary and where you are.</p>,
  },
  {
    id: 'skills',
    label: 'Skills',
    icon: <Icon name="sparkle" size={15} />,
    content: <p>What you know, and how well.</p>,
  },
  {
    id: 'experience',
    label: 'Experience',
    icon: <Icon name="layout" size={15} />,
    content: <p>Where you worked, and what you did there.</p>,
  },
];

const CODE = `<Tabs
  label="Curriculum sections"
  items={[
    { id: 'profile', label: 'Profile', content: <ProfileForm /> },
    { id: 'skills', label: 'Skills', icon: <SparkleIcon />, content: <SkillList /> },
  ]}
/>

// The app keeps the selection
<Tabs label="Settings" items={sections} activeId={section} onChange={setSection} />`;

export default function TabsDemo(heading: DemoHeading) {
  const [section, setSection] = useState('skills');

  return (
    <DemoSection
      {...heading}
      description="A row of tabs with the selected one's panel under it, for parts of one screen looked at one at a time. Tab reaches the row once, and the arrows, Home and End move along it."
      code={CODE}
    >
      <div className={demo.stack}>
        <Tabs label="Curriculum sections" items={SECTIONS} />
        <div>
          <p className={demo.caption}>Kept by the app: {section}</p>
          <Tabs
            label="The same sections, kept by the app"
            items={SECTIONS}
            activeId={section}
            onChange={setSection}
          />
        </div>
      </div>
    </DemoSection>
  );
}
