import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Icon from '../Icon';
import IconButton from './IconButton';

const ICON = <Icon name="copy" />;

describe('IconButton', () => {
  it('is named by its label, which is also its tooltip, and hides the icon', () => {
    const { container } = render(<IconButton label="Copy the link" icon={ICON} />);

    const button = screen.getByRole('button', { name: 'Copy the link' });
    expect(button).toHaveAttribute('title', 'Copy the link');
    expect(container.querySelector('svg')?.parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('keeps its label as its name, even when handed another element to be named by', () => {
    const stray = { 'aria-labelledby': 'elsewhere' };
    render(
      <>
        <span id="elsewhere">Something else</span>
        <IconButton label="Copy the link" icon={ICON} {...stray} />
      </>,
    );

    expect(screen.getByRole('button')).toHaveAccessibleName('Copy the link');
  });

  it('takes a tooltip of its own, such as why it is disabled, and keeps its name', () => {
    render(<IconButton label="Delete React" title="Still in use" disabled icon={ICON} />);

    const button = screen.getByRole('button', { name: 'Delete React' });
    expect(button).toHaveAttribute('title', 'Still in use');
    expect(button).toBeDisabled();
  });

  it('calls onClick without submitting the form it sits in', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    const handleSubmit = vi.fn((event) => event.preventDefault());
    render(
      <form onSubmit={handleSubmit}>
        <IconButton label="Copy the link" icon={ICON} onClick={handleClick} />
      </form>,
    );

    await user.click(screen.getByRole('button', { name: 'Copy the link' }));

    expect(handleClick).toHaveBeenCalledOnce();
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('passes other button attributes through, and adds the className to its own', () => {
    render(<IconButton label="Show password" icon={ICON} aria-pressed={false} className="end" />);

    const button = screen.getByRole('button', { name: 'Show password' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveClass('end');
    expect(button.classList.length).toBeGreaterThan(1);
  });
});
