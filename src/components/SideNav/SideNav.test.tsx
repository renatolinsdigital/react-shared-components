import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import SideNav from './SideNav';
import type { SideNavProps } from './SideNav';

const ITEMS: SideNavProps['items'] = [
  { label: 'Overview', href: '#overview' },
  {
    title: 'Layout',
    icon: <svg data-testid="layout-icon" />,
    items: [
      { label: 'Container', href: '#container' },
      { label: 'Section', href: '#section', icon: <svg data-testid="section-icon" /> },
    ],
  },
  {
    title: 'Forms',
    items: [{ label: 'Button', href: '#button' }],
  },
];

describe('SideNav', () => {
  it('is a navigation landmark named by its label', () => {
    render(<SideNav label="Components" items={ITEMS} />);

    const nav = screen.getByRole('navigation', { name: 'Components' });
    expect(within(nav).getByRole('link', { name: 'Overview' })).toHaveAttribute(
      'href',
      '#overview',
    );
  });

  it('puts each group in a list named by its title', () => {
    render(<SideNav label="Components" items={ITEMS} />);

    const layout = screen.getByRole('list', { name: 'Layout' });
    expect(
      within(layout)
        .getAllByRole('link')
        .map((link) => link.textContent),
    ).toEqual(['Container', 'Section']);
    expect(within(screen.getByRole('list', { name: 'Forms' })).getByRole('link')).toHaveTextContent(
      'Button',
    );
  });

  it('marks only the active link as current, as a page unless told otherwise', () => {
    const { rerender } = render(<SideNav label="Components" items={ITEMS} activeHref="#section" />);

    expect(screen.getByRole('link', { name: 'Section' })).toHaveAttribute('aria-current', 'page');
    expect(
      screen.getAllByRole('link').filter((link) => link.hasAttribute('aria-current')),
    ).toHaveLength(1);

    rerender(
      <SideNav label="Components" items={ITEMS} activeHref="#overview" ariaCurrent="location" />,
    );
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute(
      'aria-current',
      'location',
    );
    expect(screen.getByRole('link', { name: 'Section' })).not.toHaveAttribute('aria-current');
  });

  it('marks no link as current without an active href', () => {
    render(<SideNav label="Components" items={ITEMS} />);

    for (const link of screen.getAllByRole('link')) {
      expect(link).not.toHaveAttribute('aria-current');
    }
  });

  it('hides the icons from screen readers', () => {
    render(<SideNav label="Components" items={ITEMS} />);

    expect(screen.getByTestId('layout-icon').parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('section-icon').parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('link', { name: 'Section' })).toBeInTheDocument();
  });

  it('can be followed from the keyboard, and reports the link it was given', async () => {
    const onItemClick = vi.fn((_item, event: { preventDefault: () => void }) =>
      event.preventDefault(),
    );
    const user = userEvent.setup();
    render(<SideNav label="Components" items={ITEMS} onItemClick={onItemClick} />);

    await user.tab();
    await user.tab();
    expect(screen.getByRole('link', { name: 'Container' })).toHaveFocus();
    await user.keyboard('{Enter}');

    expect(onItemClick).toHaveBeenCalledWith(
      { label: 'Container', href: '#container' },
      expect.objectContaining({ type: 'click' }),
    );
  });

  it('renders its links through the component it is given, such as a router link', () => {
    function RouterLink({ href, children, ...rest }: { href: string; children: ReactNode }) {
      return (
        <a href={`/docs${href}`} data-router-link="" {...rest}>
          {children}
        </a>
      );
    }

    render(<SideNav label="Docs" items={ITEMS} activeHref="#button" as={RouterLink} />);

    const link = screen.getByRole('link', { name: 'Button' });
    expect(link).toHaveAttribute('href', '/docs#button');
    expect(link).toHaveAttribute('data-router-link');
    expect(link).toHaveAttribute('aria-current', 'page');
  });
});
