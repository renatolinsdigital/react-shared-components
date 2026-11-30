import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Checkbox from './Checkbox';

describe('Checkbox', () => {
  it('names the checkbox with its label, so a screen reader announces it', () => {
    render(<Checkbox label="Consulting" />);

    expect(screen.getByRole('checkbox', { name: 'Consulting' })).not.toBeChecked();
  });

  it('ticks and unticks from a click on its label, reporting each change', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Checkbox label="Consulting" onChange={handleChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'Consulting' });

    await user.click(screen.getByText('Consulting'));
    expect(checkbox).toBeChecked();

    await user.click(screen.getByText('Consulting'));
    expect(checkbox).not.toBeChecked();
    expect(handleChange).toHaveBeenCalledTimes(2);
  });

  it('takes the focus from Tab and ticks with Space', async () => {
    const user = userEvent.setup();
    render(<Checkbox label="Consulting" />);
    const checkbox = screen.getByRole('checkbox', { name: 'Consulting' });

    await user.tab();
    expect(checkbox).toHaveFocus();

    await user.keyboard(' ');
    expect(checkbox).toBeChecked();
  });

  it('keeps the state the caller gives it', async () => {
    const user = userEvent.setup();
    render(<Checkbox label="Consulting" checked={false} onChange={() => {}} />);

    await user.click(screen.getByRole('checkbox', { name: 'Consulting' }));

    expect(screen.getByRole('checkbox', { name: 'Consulting' })).not.toBeChecked();
  });

  it('sends its name and value with the form when ticked', async () => {
    const user = userEvent.setup();
    render(
      <form aria-label="Contact">
        <Checkbox label="Consulting" name="services" value="consulting" />
        <Checkbox label="Motion graphics" name="services" value="motion" />
        <Checkbox label="UI/UX design" name="services" value="design" defaultChecked />
      </form>,
    );

    await user.click(screen.getByRole('checkbox', { name: 'Consulting' }));

    const form = screen.getByRole<HTMLFormElement>('form', { name: 'Contact' });
    expect(new FormData(form).getAll('services')).toEqual(['consulting', 'design']);
  });

  it('stays as it is while disabled', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Checkbox label="Consulting" disabled onChange={handleChange} />);
    const checkbox = screen.getByRole('checkbox', { name: 'Consulting' });

    await user.click(screen.getByText('Consulting'));

    expect(checkbox).toBeDisabled();
    expect(checkbox).not.toBeChecked();
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('adds the className of the caller to its own, on the outer label', () => {
    render(<Checkbox label="Consulting" className="wide" />);

    const label = screen.getByText('Consulting').closest('label');
    expect(label).toHaveClass('wide');
    expect(label?.classList.length).toBeGreaterThan(1);
    expect(screen.getByRole('checkbox')).not.toHaveClass('wide');
  });
});
