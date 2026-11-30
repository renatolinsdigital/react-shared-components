import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import Tabs from './Tabs';

const ITEMS = [
  { id: 'profile', label: 'Profile', content: <p>Your headline</p> },
  { id: 'skills', label: 'Skills', content: <p>What you know</p> },
  { id: 'education', label: 'Education', content: <p>Where you studied</p> },
];

const tab = (name: string) => screen.getByRole('tab', { name });

describe('Tabs', () => {
  it('names the row and selects the first tab, showing its panel only', () => {
    render(<Tabs label="Sections" items={ITEMS} />);

    expect(screen.getByRole('tablist', { name: 'Sections' })).toBeInTheDocument();
    expect(tab('Profile')).toHaveAttribute('aria-selected', 'true');
    expect(tab('Skills')).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByRole('tabpanel', { name: 'Profile' })).toHaveTextContent('Your headline');
    expect(screen.queryByText('What you know')).not.toBeInTheDocument();
  });

  it('ties each tab to a panel that is in the page, selected or not', () => {
    render(<Tabs label="Sections" items={ITEMS} />);

    for (const { label } of ITEMS) {
      const panel = document.getElementById(tab(label).getAttribute('aria-controls')!);
      expect(panel).toHaveAttribute('role', 'tabpanel');
      expect(panel).toHaveAttribute('aria-labelledby', tab(label).id);
    }
  });

  it('selects the tab that is clicked, and reports it', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Tabs label="Sections" items={ITEMS} onChange={handleChange} />);

    await user.click(tab('Skills'));

    expect(tab('Skills')).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Skills' })).toHaveTextContent('What you know');
    expect(screen.queryByText('Your headline')).not.toBeInTheDocument();
    expect(handleChange).toHaveBeenCalledExactlyOnceWith('skills');
  });

  it('says nothing when the selected tab is clicked again', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Tabs label="Sections" items={ITEMS} onChange={handleChange} />);

    await user.click(tab('Profile'));

    expect(handleChange).not.toHaveBeenCalled();
  });

  it('is one stop for Tab, at the selected tab, then moves on to the panel', async () => {
    const user = userEvent.setup();
    render(<Tabs label="Sections" items={ITEMS} defaultActiveId="skills" />);

    await user.tab();
    expect(tab('Skills')).toHaveFocus();

    await user.tab();
    expect(screen.getByRole('tabpanel', { name: 'Skills' })).toHaveFocus();
  });

  it('moves and selects with the arrows, wrapping at both ends, and with Home and End', async () => {
    const user = userEvent.setup();
    render(<Tabs label="Sections" items={ITEMS} />);
    await user.tab();

    for (const [key, expected] of [
      ['{ArrowRight}', 'Skills'],
      ['{ArrowLeft}', 'Profile'],
      ['{ArrowLeft}', 'Education'],
      ['{ArrowRight}', 'Profile'],
      ['{End}', 'Education'],
      ['{Home}', 'Profile'],
    ]) {
      await user.keyboard(key);
      expect(tab(expected)).toHaveFocus();
      expect(tab(expected)).toHaveAttribute('aria-selected', 'true');
    }
  });

  it('leaves an arrow with a modifier to the browser', async () => {
    const user = userEvent.setup();
    render(<Tabs label="Sections" items={ITEMS} />);
    await user.tab();

    await user.keyboard('{Alt>}{ArrowRight}{/Alt}');

    expect(tab('Profile')).toHaveAttribute('aria-selected', 'true');
    expect(tab('Profile')).toHaveFocus();
  });

  it("keeps the app's selection, and keeps moving the focus when the app does not follow", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Tabs label="Sections" items={ITEMS} activeId="profile" onChange={handleChange} />);
    await user.tab();

    await user.keyboard('{ArrowRight}{ArrowRight}');

    expect(tab('Education')).toHaveFocus();
    expect(tab('Profile')).toHaveAttribute('aria-selected', 'true');
    expect(handleChange.mock.calls).toEqual([['skills'], ['education']]);
  });

  it('selects the first tab when the selected id is gone', () => {
    const { rerender } = render(<Tabs label="Sections" items={ITEMS} activeId="skills" />);

    rerender(<Tabs label="Sections" items={[ITEMS[0], ITEMS[2]]} activeId="skills" />);

    expect(tab('Profile')).toHaveAttribute('aria-selected', 'true');
    expect(tab('Profile')).toHaveAttribute('tabindex', '0');
  });

  it('never submits a form it sits in', async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={handleSubmit}>
        <Tabs label="Sections" items={ITEMS} />
      </form>,
    );

    await user.click(tab('Skills'));

    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('hides a tab icon from screen readers', () => {
    render(<Tabs label="Sections" items={[{ ...ITEMS[0], icon: <svg data-testid="glyph" /> }]} />);

    expect(screen.getByTestId('glyph').parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(tab('Profile')).toBeInTheDocument();
  });

  it("renders the selected panel's content on the server", () => {
    const html = renderToString(<Tabs label="Sections" items={ITEMS} defaultActiveId="skills" />);

    expect(html).toContain('What you know');
    expect(html).not.toContain('Your headline');
  });

  it('adds the className of the caller to its own', () => {
    const { container } = render(<Tabs label="Sections" items={ITEMS} className="wide" />);

    expect(container.firstElementChild).toHaveClass('wide');
    expect(container.firstElementChild?.classList.length).toBeGreaterThan(1);
  });
});
