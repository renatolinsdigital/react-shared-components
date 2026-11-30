import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TextArea from './TextArea';

describe('TextArea', () => {
  it('names the text area with its label, so a screen reader announces it', () => {
    render(<TextArea label="Message" />);

    expect(screen.getByLabelText('Message').tagName).toBe('TEXTAREA');
  });

  it("reads its hint with the field, after the caller's own description", () => {
    render(
      <>
        <p id="note">Optional</p>
        <TextArea label="Languages" hint="One per line" aria-describedby="note" />
      </>,
    );

    expect(screen.getByLabelText('Languages')).toHaveAccessibleDescription('Optional One per line');
  });

  it('is undescribed without a hint', () => {
    render(<TextArea label="Message" />);

    expect(screen.getByLabelText('Message')).not.toHaveAttribute('aria-describedby');
  });
});
