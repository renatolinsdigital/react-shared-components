import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import SideNav from './SideNav';
import type { SideNavProps } from './SideNav';

function rect(top: number, height: number): DOMRect {
  return {
    top,
    height,
    bottom: top + height,
    left: 0,
    right: 200,
    width: 200,
    x: 0,
    y: top,
    toJSON: () => ({}),
  };
}

/**
 * jsdom lays nothing out, so this gives an element the sizes a browser would: a scroll area
 * `height` tall at `top` in the viewport, over `contentHeight` of content scrolled by `scrollTop`.
 * Returns the mock that stands in for its `scrollTo`.
 */
function layOutScrollArea(
  element: HTMLElement,
  { top = 100, height = 300, contentHeight = 1000, scrollTop = 0 } = {},
) {
  const scrollTo = vi.fn();
  element.style.overflowY = 'auto';
  Object.defineProperties(element, {
    clientHeight: { configurable: true, value: height },
    scrollHeight: { configurable: true, value: contentHeight },
    scrollTop: { configurable: true, writable: true, value: scrollTop },
    scrollTo: { configurable: true, value: scrollTo },
  });
  vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(rect(top, height));
  return scrollTo;
}

/** The menu inside a column, as a sticky sidebar holds it. */
function InColumn(props: Partial<SideNavProps>) {
  return (
    <div>
      <SideNav label="Components" items={ITEMS} {...props} />
    </div>
  );
}

/** The column around the menu, which the tests lay out as a scroll area. */
function getColumn() {
  return screen.getByRole('navigation', { name: 'Components' }).parentElement as HTMLElement;
}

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

  describe('keepActiveInView', () => {
    it('scrolls the column down until a current link below its view shows, with a margin', () => {
      const { rerender } = render(<InColumn keepActiveInView />);
      const scrollTo = layOutScrollArea(getColumn());
      // 400px into the column's content, past the 300px in view
      vi.spyOn(
        screen.getByRole('link', { name: 'Button' }),
        'getBoundingClientRect',
      ).mockReturnValue(rect(500, 30));

      rerender(<InColumn keepActiveInView activeHref="#button" />);

      // The link's bottom (430) plus the 24px margin, at the bottom of the 300px view
      expect(scrollTo).toHaveBeenCalledWith({ top: 154 });
    });

    it('scrolls the column up until a current link above its view shows, with a margin', () => {
      const { rerender } = render(<InColumn keepActiveInView />);
      const scrollTo = layOutScrollArea(getColumn(), { scrollTop: 400 });
      // 200px into the column's content, above the part in view (400 to 700)
      vi.spyOn(
        screen.getByRole('link', { name: 'Overview' }),
        'getBoundingClientRect',
      ).mockReturnValue(rect(-100, 30));

      rerender(<InColumn keepActiveInView activeHref="#overview" />);

      expect(scrollTo).toHaveBeenCalledWith({ top: 176 });
    });

    it('leaves the column where it is while the current link shows', () => {
      const { rerender } = render(<InColumn keepActiveInView />);
      const scrollTo = layOutScrollArea(getColumn());
      vi.spyOn(
        screen.getByRole('link', { name: 'Container' }),
        'getBoundingClientRect',
      ).mockReturnValue(rect(150, 30));

      rerender(<InColumn keepActiveInView activeHref="#container" />);

      expect(scrollTo).not.toHaveBeenCalled();
    });

    it('scrolls nothing unless asked to', () => {
      const { rerender } = render(<InColumn />);
      const scrollTo = layOutScrollArea(getColumn());
      vi.spyOn(
        screen.getByRole('link', { name: 'Button' }),
        'getBoundingClientRect',
      ).mockReturnValue(rect(500, 30));

      rerender(<InColumn activeHref="#button" />);

      expect(scrollTo).not.toHaveBeenCalled();
    });

    it('never scrolls the page, even when nothing closer scrolls', () => {
      const { body } = document;
      const { rerender } = render(<InColumn keepActiveInView />);
      const scrollPage = layOutScrollArea(body, { top: 0 });
      vi.spyOn(
        screen.getByRole('link', { name: 'Button' }),
        'getBoundingClientRect',
      ).mockReturnValue(rect(500, 30));

      try {
        rerender(<InColumn keepActiveInView activeHref="#button" />);
        expect(scrollPage).not.toHaveBeenCalled();
      } finally {
        vi.mocked(body.getBoundingClientRect).mockRestore();
        body.removeAttribute('style');
        for (const property of ['clientHeight', 'scrollHeight', 'scrollTop', 'scrollTo']) {
          Reflect.deleteProperty(body, property);
        }
      }
    });
  });
});
