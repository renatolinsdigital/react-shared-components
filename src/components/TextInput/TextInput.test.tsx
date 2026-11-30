import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TextInput from './TextInput';

describe('TextInput', () => {
  it('names the input with its label, so a screen reader announces it', () => {
    render(<TextInput label="Email" type="email" />);

    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email');
  });

  it('keeps an id given by the caller', () => {
    render(<TextInput label="Email" id="contact-email" />);

    expect(screen.getByLabelText('Email')).toHaveAttribute('id', 'contact-email');
  });

  it('shows an error under the input', () => {
    render(<TextInput label="Cover" error="Please enter a valid URL" />);

    expect(screen.getByText('Please enter a valid URL')).toBeVisible();
  });

  it('reads its error with the field and marks the field invalid', () => {
    render(<TextInput label="Cover" error="Please enter a valid URL" />);

    const input = screen.getByRole('textbox', { name: 'Cover' });
    expect(input).toHaveAccessibleDescription('Please enter a valid URL');
    expect(input).toBeInvalid();
  });

  it('keeps a description given by the caller next to the error', () => {
    render(
      <>
        <p id="cover-hint">A link to a JPEG</p>
        <TextInput label="Cover" aria-describedby="cover-hint" error="Please enter a valid URL" />
      </>,
    );

    expect(screen.getByRole('textbox', { name: 'Cover' })).toHaveAccessibleDescription(
      'A link to a JPEG Please enter a valid URL',
    );
  });

  it('reads its hint with the field, which stays valid', () => {
    render(<TextInput label="Password" type="password" hint="At least 15 characters" />);

    const input = screen.getByLabelText('Password');
    expect(screen.getByText('At least 15 characters')).toBeVisible();
    expect(input).toHaveAccessibleDescription('At least 15 characters');
    expect(input).toBeValid();
  });

  it("reads the caller's description, then the hint, then the error", () => {
    render(
      <>
        <p id="cover-note">Shown on the card</p>
        <TextInput
          label="Cover"
          aria-describedby="cover-note"
          hint="A link to a JPEG"
          error="Please enter a valid URL"
        />
      </>,
    );

    expect(screen.getByRole('textbox', { name: 'Cover' })).toHaveAccessibleDescription(
      'Shown on the card A link to a JPEG Please enter a valid URL',
    );
  });

  it('keeps its label, hint and error when compact', () => {
    render(<TextInput compact label="Tag" hint="One word" error="Already in use" />);

    expect(screen.getByRole('textbox', { name: 'Tag' })).toHaveAccessibleDescription(
      'One word Already in use',
    );
  });

  it('is valid and undescribed without an error', () => {
    render(<TextInput label="Cover" />);

    const input = screen.getByRole('textbox', { name: 'Cover' });
    expect(input).toBeValid();
    expect(input).not.toHaveAttribute('aria-describedby');
  });

  it('takes its name from aria-label when there is no visible label', () => {
    render(<TextInput aria-label="Search posts" type="search" />);

    expect(screen.getByRole('searchbox', { name: 'Search posts' })).toBeInTheDocument();
  });
});
