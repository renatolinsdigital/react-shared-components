import { Accordion } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const QUESTIONS = [
  {
    id: 'install',
    title: 'How do I install it?',
    content: <p>From npm, as rl-react-components. Import its stylesheet once, at the root.</p>,
  },
  {
    id: 'theme',
    title: 'Can I change the colours?',
    content: (
      <>
        <p>Every colour is a CSS custom property.</p>
        <p>Override the ones you want in your own stylesheet, loaded after the library's.</p>
      </>
    ),
  },
  {
    id: 'license',
    title: 'What is the license?',
    content: <p>MIT.</p>,
  },
];

const CODE = `<Accordion
  headingLevel={4}
  defaultOpen={['install']}
  items={[
    { id: 'install', title: 'How do I install it?', content: <p>From npm.</p> },
    { id: 'license', title: 'What is the license?', content: <p>MIT.</p> },
  ]}
/>

// Opening one closes the other
<Accordion singleOpen items={questions} />`;

export default function AccordionDemo(heading: DemoHeading) {
  return (
    <DemoSection
      {...heading}
      description="Titles that open and close their content, on the browser's own details element, so it works from the keyboard and before any script runs. Several can be open, or with singleOpen one at a time."
      code={CODE}
    >
      <div className={demo.stack}>
        <div>
          <p className={demo.caption}>Several can be open</p>
          <Accordion headingLevel={4} defaultOpen={['install']} items={QUESTIONS} />
        </div>
        <div>
          <p className={demo.caption}>One at a time, with singleOpen</p>
          <Accordion singleOpen items={QUESTIONS} />
        </div>
      </div>
    </DemoSection>
  );
}
