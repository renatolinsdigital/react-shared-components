import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import SegmentedControl from './SegmentedControl';

const LANGUAGES = [
  { value: 'en', label: 'English', lang: 'en' },
  { value: 'pt', label: 'Português', lang: 'pt-BR' },
];

const option = (name: string) => screen.getByRole('radio', { name });

describe('SegmentedControl', () => {
  it('is a named group of radios, one for each option', () => {
    render(<SegmentedControl label="Editing" options={LANGUAGES} />);

    expect(screen.getByRole('group', { name: 'Editing' })).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(2);
    expect(option('English')).not.toBeChecked();
  });

  it('picks one option at a time, from a click, and reports it', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <SegmentedControl
        label="Editing"
        options={LANGUAGES}
        defaultValue="en"
        onChange={handleChange}
      />,
    );

    await user.click(screen.getByText('Português'));

    expect(option('Português')).toBeChecked();
    expect(option('English')).not.toBeChecked();
    expect(handleChange).toHaveBeenCalledExactlyOnceWith('pt');
  });

  it('is one stop for Tab, at the picked option, and the arrows pick the next', async () => {
    const user = userEvent.setup();
    render(
      <>
        <SegmentedControl label="Editing" options={LANGUAGES} defaultValue="en" />
        <button type="button">After</button>
      </>,
    );

    await user.tab();
    expect(option('English')).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(option('Português')).toBeChecked();

    await user.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it('keeps the pick the app gives it', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <SegmentedControl label="Editing" options={LANGUAGES} value="en" onChange={handleChange} />,
    );

    await user.click(screen.getByText('Português'));

    expect(option('English')).toBeChecked();
    expect(handleChange).toHaveBeenCalledWith('pt');
  });

  it('keeps two controls apart, though neither is given a name', async () => {
    const user = userEvent.setup();
    render(
      <>
        <SegmentedControl label="First" options={LANGUAGES} defaultValue="en" />
        <SegmentedControl label="Second" options={LANGUAGES} defaultValue="en" />
      </>,
    );
    const [firstPortuguese] = screen.getAllByRole('radio', { name: 'Português' });

    await user.click(firstPortuguese);

    const [first, second] = screen.getAllByRole('radio', { name: 'English' });
    expect(first).not.toBeChecked();
    expect(second).toBeChecked();
  });

  it("sends the picked value with the form, under the caller's name", () => {
    render(
      <form aria-label="Post">
        <SegmentedControl label="Editing" name="language" options={LANGUAGES} defaultValue="pt" />
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>('form', { name: 'Post' });
    expect(new FormData(form).get('language')).toBe('pt');
  });

  it("marks each option with its own language, for the screen reader's voice", () => {
    render(<SegmentedControl label="Editing" options={LANGUAGES} />);

    expect(screen.getByText('Português').closest('label')).toHaveAttribute('lang', 'pt-BR');
  });

  it('keeps the group name when the label is only for screen readers', () => {
    render(<SegmentedControl label="Editing" hideLabel options={LANGUAGES} />);

    expect(screen.getByRole('group', { name: 'Editing' })).toBeInTheDocument();
    expect(screen.getByText('Editing').className).toContain('hiddenLabel');
  });

  it('cannot be changed while disabled', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <SegmentedControl
        label="Editing"
        options={LANGUAGES}
        defaultValue="en"
        disabled
        onChange={handleChange}
      />,
    );

    await user.click(screen.getByText('Português'));

    expect(option('Português')).toBeDisabled();
    expect(option('English')).toBeChecked();
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('adds the className of the caller to its own', () => {
    render(<SegmentedControl label="Editing" options={LANGUAGES} className="wide" />);

    const group = screen.getByRole('group', { name: 'Editing' });
    expect(group).toHaveClass('wide');
    expect(group.classList.length).toBeGreaterThan(1);
  });
});
