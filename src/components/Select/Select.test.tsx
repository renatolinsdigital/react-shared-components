import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Select from './Select';

describe('Select', () => {
  it('names the select with its label and offers the placeholder first', () => {
    render(
      <Select
        label="Role"
        placeholder="Select..."
        options={[{ value: 'ADMIN', label: 'Admin' }]}
        defaultValue=""
      />,
    );

    const select = screen.getByLabelText('Role');
    expect(select).toHaveDisplayValue('Select...');
    expect(screen.getByRole('option', { name: 'Admin' })).toBeInTheDocument();
  });

  it('offers only its options without a placeholder, starting on the first', () => {
    render(
      <Select
        label="Contract"
        options={[
          { value: 'full-time', label: 'Full-time' },
          { value: 'freelance', label: 'Freelance' },
        ]}
      />,
    );

    expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual([
      'Full-time',
      'Freelance',
    ]);
    expect(screen.getByLabelText('Contract')).toHaveValue('full-time');
  });

  it("reads its hint with the field, after the caller's own description", () => {
    render(
      <>
        <p id="note">Required</p>
        <Select
          label="Role"
          placeholder="Select..."
          options={[]}
          hint="Admins can sign in"
          aria-describedby="note"
        />
      </>,
    );

    expect(screen.getByLabelText('Role')).toHaveAccessibleDescription(
      'Required Admins can sign in',
    );
  });
});
