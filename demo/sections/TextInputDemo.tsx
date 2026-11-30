import { useState } from 'react';
import { TextInput } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const CODE = `<TextInput label="Name" placeholder="Ada Lovelace" />

<TextInput label="Password" type="password" hint="At least 15 characters" />

<TextInput
  label="Email"
  type="email"
  value={email}
  onChange={(event) => setEmail(event.target.value)}
  onBlur={() => setWasTouched(true)}
  error={wasTouched && !isValidEmail ? 'Please enter a valid email address' : undefined}
/>`;

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export default function TextInputDemo(heading: DemoHeading) {
  const [email, setEmail] = useState('');
  const [wasTouched, setWasTouched] = useState(false);
  const isValidEmail = EMAIL_PATTERN.test(email);

  return (
    <DemoSection
      {...heading}
      description="A labelled input with an optional hint and error line. The label and both lines are tied to the input, so screen readers announce them. Leave the email field to see the error."
      code={CODE}
    >
      <div className={demo.grid}>
        <TextInput label="Name" placeholder="Ada Lovelace" />
        <TextInput label="Password" type="password" hint="At least 15 characters" />
        <TextInput
          label="Email"
          type="email"
          placeholder="ada@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onBlur={() => setWasTouched(true)}
          error={wasTouched && !isValidEmail ? 'Please enter a valid email address' : undefined}
        />
      </div>
    </DemoSection>
  );
}
