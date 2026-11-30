import { LevelChip } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const SKILLS = [
  { name: 'React', level: 5 },
  { name: 'TypeScript', level: 5 },
  { name: 'GraphQL', level: 4 },
  { name: 'PostgreSQL', level: 3 },
  { name: 'Rust', level: 2 },
];

const CODE = `<LevelChip label="React" level={5} levelLabel="Level 5 of 5" />

<LevelChip label="Climbing" level={2} max={3} levelLabel="Grade 2 of 3" />`;

export default function LevelChipDemo(heading: DemoHeading) {
  return (
    <DemoSection
      {...heading}
      description="A name with its level in dots, such as a skill and how well it is known. Screen readers read the level in the words you give it."
      code={CODE}
    >
      <div className={demo.stack}>
        <ul className={`${demo.row} ${demo.plainList}`}>
          {SKILLS.map((skill) => (
            <li key={skill.name}>
              <LevelChip
                label={skill.name}
                level={skill.level}
                levelLabel={`Level ${skill.level} of 5`}
              />
            </li>
          ))}
        </ul>
        <div className={demo.row}>
          <LevelChip label="Climbing" level={2} max={3} levelLabel="Grade 2 of 3" />
        </div>
      </div>
    </DemoSection>
  );
}
