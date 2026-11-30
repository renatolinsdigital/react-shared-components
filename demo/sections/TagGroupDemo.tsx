import { useState } from 'react';
import { TagGroup } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const SKILLS = [
  { value: 'react', label: 'React' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'scss', label: 'SCSS' },
  { value: 'canvas', label: 'Canvas' },
];

const CATEGORIES = [
  { value: 'development', label: 'Development' },
  { value: 'design', label: 'Design' },
  { value: 'motion', label: 'Motion' },
];

const CODE = `<TagGroup label="Skills" options={skills} selected={skillIds} onChange={setSkillIds} />

<TagGroup
  selection="single"
  label="Category"
  options={categories}
  selected={categoryId}
  onChange={setCategoryId}
/>`;

export default function TagGroupDemo(heading: DemoHeading) {
  const [skills, setSkills] = useState<string[]>(['react']);
  const [category, setCategory] = useState<string | null>('design');

  return (
    <DemoSection
      {...heading}
      description="A labelled row of toggle tags. Pick several, or with selection set to single, one at most: pressing it again clears it. The caller holds the selection."
      code={CODE}
    >
      <div className={demo.stack}>
        <TagGroup label="Skills" options={SKILLS} selected={skills} onChange={setSkills} />
        <TagGroup
          selection="single"
          label="Category"
          options={CATEGORIES}
          selected={category}
          onChange={setCategory}
        />
        <p className={demo.caption}>
          Skills: {skills.join(', ') || 'none'}. Category: {category ?? 'none'}.
        </p>
      </div>
    </DemoSection>
  );
}
