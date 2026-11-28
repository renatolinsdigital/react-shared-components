import { useState } from 'react';
import { Button, useRotatingMessage } from 'react-shared-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const STATUS_MESSAGES = ['Open to new projects', 'Booked from March', 'Replies within a day'];

const CODE = `const [paused, setPaused] = useState(false);
const { message, isFading } = useRotatingMessage(messages, 2500, paused);

<p className={isFading ? styles.hidden : styles.shown}>{message}</p>
<Button onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</Button>`;

export default function UseRotatingMessageDemo(heading: DemoHeading) {
  const [paused, setPaused] = useState(false);
  const { message, isFading } = useRotatingMessage(STATUS_MESSAGES, 2500, paused);

  return (
    <DemoSection
      {...heading}
      description={
        <>
          Cycles through a list of messages on a timer. <code>isFading</code> turns true for 300ms
          before each swap, so the text can fade out and back in. <code>paused</code> holds the
          current message, for a pause control.
        </>
      }
      code={CODE}
    >
      <div className={demo.row}>
        <p className={`${demo.statusPill} ${isFading ? demo.fading : ''}`}>
          <span className={demo.statusDot} />
          {message}
        </p>
        <Button type="button" variant="secondary" size="small" onClick={() => setPaused(!paused)}>
          {paused ? 'Play' : 'Pause'}
        </Button>
      </div>
    </DemoSection>
  );
}
