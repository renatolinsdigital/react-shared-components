import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import TagGroup from './TagGroup';

const SKILLS = [
  { value: '1', label: 'React' },
  { value: '2', label: 'Sass' },
  { value: '3', label: 'Canvas' },
];

function pressedTags() {
  return screen
    .getAllByRole('button')
    .filter((button) => button.getAttribute('aria-pressed') === 'true')
    .map((button) => button.textContent);
}

describe('TagGroup', () => {
  it('is a group named by its label, with a toggle button per option', () => {
    render(<TagGroup label="Skills" options={SKILLS} selected={['2']} onChange={() => {}} />);

    const group = screen.getByRole('group', { name: 'Skills' });
    expect(group).toContainElement(screen.getByRole('button', { name: 'React' }));
    expect(pressedTags()).toEqual(['Sass']);
  });

  it('picks several by default, and takes one out when pressed again', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    function Picker() {
      const [selected, setSelected] = useState<string[]>([]);
      return (
        <TagGroup
          label="Skills"
          options={SKILLS}
          selected={selected}
          onChange={(next) => {
            handleChange(next);
            setSelected(next);
          }}
        />
      );
    }
    render(<Picker />);

    await user.click(screen.getByRole('button', { name: 'Canvas' }));
    await user.click(screen.getByRole('button', { name: 'React' }));
    expect(handleChange).toHaveBeenLastCalledWith(['3', '1']);

    await user.click(screen.getByRole('button', { name: 'Canvas' }));
    expect(handleChange).toHaveBeenLastCalledWith(['1']);
    expect(pressedTags()).toEqual(['React']);
  });

  it('keeps one at most with selection="single", and clears it when pressed again', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    function Picker() {
      const [selected, setSelected] = useState<string | null>('1');
      return (
        <TagGroup
          selection="single"
          label="Category"
          options={SKILLS}
          selected={selected}
          onChange={(next) => {
            handleChange(next);
            setSelected(next);
          }}
        />
      );
    }
    render(<Picker />);

    await user.click(screen.getByRole('button', { name: 'Sass' }));
    expect(handleChange).toHaveBeenLastCalledWith('2');
    expect(pressedTags()).toEqual(['Sass']);

    await user.click(screen.getByRole('button', { name: 'Sass' }));
    expect(handleChange).toHaveBeenLastCalledWith(null);
    expect(pressedTags()).toEqual([]);
  });

  it('submits no form it sits in', async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn((event) => event.preventDefault());
    render(
      <form onSubmit={handleSubmit}>
        <TagGroup label="Skills" options={SKILLS} selected={[]} onChange={() => {}} />
      </form>,
    );

    await user.click(screen.getByRole('button', { name: 'React' }));

    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('adds the className of the caller to its own', () => {
    render(
      <TagGroup label="Skills" className="wide" options={[]} selected={[]} onChange={() => {}} />,
    );

    const group = screen.getByRole('group', { name: 'Skills' });
    expect(group).toHaveClass('wide');
    expect(group.classList.length).toBeGreaterThan(1);
  });
});
