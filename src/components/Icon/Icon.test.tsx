import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Icon, { ICON_NAMES } from './Icon';
import styles from './Icon.module.scss';

describe('Icon', () => {
  it('stays out of the name of the control around it', () => {
    render(
      <button type="button">
        <Icon name="bell" /> Notify me
      </button>,
    );

    expect(screen.getByRole('button', { name: 'Notify me' })).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('leaves an icon-only control to be named by its aria-label', () => {
    render(
      <button type="button" aria-label="Notifications">
        <Icon name="bell" />
      </button>,
    );

    const button = screen.getByRole('button', { name: 'Notifications' });
    const svg = button.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('focusable', 'false');
  });

  it('draws in the colour of the text, on the 24px grid, at 18px by default', () => {
    const { container } = render(<Icon name="check" />);
    const svg = container.querySelector('svg');

    expect(svg).toHaveAttribute('viewBox', '0 0 24 24');
    expect(svg).toHaveAttribute('stroke', 'currentColor');
    expect(svg).toHaveAttribute('fill', 'none');
    expect(svg).toHaveAttribute('width', '18');
    expect(svg).toHaveAttribute('height', '18');
  });

  it('takes its width and height from size', () => {
    const { container } = render(<Icon name="check" size={13} />);
    const svg = container.querySelector('svg');

    expect(svg).toHaveAttribute('width', '13');
    expect(svg).toHaveAttribute('height', '13');
  });

  it('adds the given class after its own', () => {
    const { container } = render(<Icon name="check" className="nav-icon" />);

    expect(container.querySelector('svg')).toHaveAttribute('class', `${styles.icon} nav-icon`);
  });

  it('draws something for every name in the set', () => {
    for (const name of ICON_NAMES) {
      const { container, unmount } = render(<Icon name={name} />);
      expect(container.querySelector('svg')?.childElementCount, name).toBeGreaterThan(0);
      unmount();
    }
  });
});
