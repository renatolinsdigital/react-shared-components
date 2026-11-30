import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LevelChip from './LevelChip';

/** Which dots are filled, as a string such as "●●●○○". */
function drawnDots(name: string): string {
  return [...screen.getByRole('img', { name }).children]
    .map((dot) => (dot.className.includes('filledDot') ? '●' : '○'))
    .join('');
}

describe('LevelChip', () => {
  it('shows its label and its level in five dots, named for screen readers', () => {
    render(<LevelChip label="React" level={4} levelLabel="Level 4 of 5" />);

    expect(screen.getByText('React')).toBeInTheDocument();
    expect(drawnDots('Level 4 of 5')).toBe('●●●●○');
    expect(screen.getByRole('img', { name: 'Level 4 of 5' })).toHaveAttribute(
      'title',
      'Level 4 of 5',
    );
  });

  it('draws as many dots as max says', () => {
    render(<LevelChip label="Climbing" level={2} max={3} levelLabel="Grade 2 of 3" />);

    expect(drawnDots('Grade 2 of 3')).toBe('●●○');
  });

  it.each([
    [-1, '○○○○○'],
    [0, '○○○○○'],
    [2.9, '●●○○○'],
    [9, '●●●●●'],
    [Number.NaN, '○○○○○'],
  ])('keeps a level of %s within its dots', (level, expected) => {
    render(<LevelChip label="React" level={level} levelLabel="Level" />);

    expect(drawnDots('Level')).toBe(expected);
  });

  it('passes other attributes to the chip, and adds the className of the caller', () => {
    const { container } = render(
      <LevelChip
        label="React"
        level={5}
        levelLabel="Level 5 of 5"
        className="wide"
        data-skill="react"
      />,
    );

    expect(container.firstElementChild).toHaveClass('wide');
    expect(container.firstElementChild?.classList.length).toBeGreaterThan(1);
    expect(container.firstElementChild).toHaveAttribute('data-skill', 'react');
  });
});
