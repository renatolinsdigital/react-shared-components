import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Switch from './Switch';

const control = () => screen.getByRole('switch', { name: 'Available for hire' });

describe('Switch', () => {
  it('is a switch named by its label, off at first', () => {
    render(<Switch label="Available for hire" />);

    expect(control()).not.toBeChecked();
  });

  it('turns on and off from a click on its label, reporting each change', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Switch label="Available for hire" onChange={handleChange} />);

    await user.click(screen.getByText('Available for hire'));
    expect(control()).toBeChecked();

    await user.click(screen.getByText('Available for hire'));
    expect(control()).not.toBeChecked();
    expect(handleChange).toHaveBeenCalledTimes(2);
  });

  it('takes the focus from Tab and turns with Space', async () => {
    const user = userEvent.setup();
    render(<Switch label="Available for hire" />);

    await user.tab();
    expect(control()).toHaveFocus();

    await user.keyboard(' ');
    expect(control()).toBeChecked();
  });

  it('keeps the state the caller gives it', async () => {
    const user = userEvent.setup();
    render(<Switch label="Available for hire" checked={false} onChange={() => {}} />);

    await user.click(control());

    expect(control()).not.toBeChecked();
  });

  it('keeps its name when the label is only for screen readers', () => {
    render(<Switch label="Available for hire" hideLabel />);

    expect(control()).toBeInTheDocument();
    expect(screen.getByText('Available for hire').className).toContain('hiddenLabel');
  });

  it('sends its name and value with the form when on', () => {
    render(
      <form aria-label="Profile">
        <Switch label="Available for hire" name="availability" value="open" defaultChecked />
        <Switch label="Newsletter" name="newsletter" />
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>('form', { name: 'Profile' });
    expect([...new FormData(form)]).toEqual([['availability', 'open']]);
  });

  it('stays as it is while disabled', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Switch label="Available for hire" disabled onChange={handleChange} />);

    await user.click(screen.getByText('Available for hire'));

    expect(control()).toBeDisabled();
    expect(control()).not.toBeChecked();
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('adds the className of the caller to its own, on the outer label', () => {
    render(<Switch label="Available for hire" className="wide" />);

    const label = screen.getByText('Available for hire').closest('label');
    expect(label).toHaveClass('wide');
    expect(label?.classList.length).toBeGreaterThan(1);
    expect(control()).not.toHaveClass('wide');
  });
});
