import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Pagination from './Pagination';
import type { PaginationLabels, PaginationProps } from './Pagination';

const LABELS: PaginationLabels = {
  previous: 'Previous',
  next: 'Next',
  goTo: 'Go to',
  goToSubmit: 'Go',
  goToError: (pageCount) => `Enter a page from 1 to ${pageCount}`,
};

const BASE_PROPS: PaginationProps = {
  page: 1,
  totalItems: 240,
  onPageChange: () => {},
  label: 'Pages of posts',
  labels: LABELS,
};

/** An app that keeps the page, as every app does. */
function PagedList({ page: firstPage, onPageChange, ...props }: PaginationProps) {
  const [page, setPage] = useState(firstPage);
  return (
    <Pagination
      {...props}
      page={page}
      onPageChange={(nextPage) => {
        onPageChange(nextPage);
        setPage(nextPage);
      }}
    />
  );
}

const button = (name: string) => screen.getByRole('button', { name });
const goToField = () => screen.getByRole('textbox', { name: 'Go to' });
const shownPages = () => screen.getAllByRole('listitem').map((item) => Number(item.textContent));
const visibleGaps = (container: HTMLElement) =>
  [...container.querySelectorAll('[class*="gap"]')].filter(
    (gap) => !gap.className.includes('emptyGap'),
  );

describe('Pagination', () => {
  it('is a named landmark that says which page is the current one', () => {
    render(<Pagination {...BASE_PROPS} page={2} />);

    expect(screen.getByRole('navigation', { name: 'Pages of posts' })).toBeInTheDocument();
    expect(button('2')).toHaveAttribute('aria-current', 'page');
    expect(button('1')).not.toHaveAttribute('aria-current');
  });

  it.each([
    { page: 1, shown: [1, 2, 3] },
    { page: 2, shown: [1, 2, 3] },
    { page: 12, shown: [11, 12, 13] },
    { page: 24, shown: [22, 23, 24] },
  ])('shows three numbers around page $page of 24', ({ page, shown }) => {
    render(<Pagination {...BASE_PROPS} page={page} />);

    expect(shownPages()).toEqual(shown);
  });

  it('works out the pages from the page size, a last page in part included', () => {
    render(<Pagination {...BASE_PROPS} totalItems={41} pageSize={20} maxPageNumbers={10} />);

    expect(shownPages()).toEqual([1, 2, 3]);
  });

  it('shows as many page numbers as it is told to', () => {
    render(<Pagination {...BASE_PROPS} totalItems={100} maxPageNumbers={10} />);

    expect(shownPages()).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('asks for the page of the number, or the step, that was pressed', async () => {
    const user = userEvent.setup();
    const handlePageChange = vi.fn();
    render(<Pagination {...BASE_PROPS} page={12} onPageChange={handlePageChange} />);

    await user.click(button('13'));
    await user.click(button('Previous'));
    await user.click(button('Next'));

    expect(handlePageChange.mock.calls).toEqual([[13], [11], [13]]);
  });

  it('stays on the page the app gives it', async () => {
    const user = userEvent.setup();
    render(<Pagination {...BASE_PROPS} page={12} />);

    await user.click(button('Next'));

    expect(button('12')).toHaveAttribute('aria-current', 'page');
  });

  it('asks for nothing when the current page is pressed', async () => {
    const user = userEvent.setup();
    const handlePageChange = vi.fn();
    render(<Pagination {...BASE_PROPS} page={2} onPageChange={handlePageChange} />);

    await user.click(button('2'));

    expect(handlePageChange).not.toHaveBeenCalled();
  });

  it('turns a step off at its end of the list, without dropping the focus on it', async () => {
    const user = userEvent.setup();
    const handlePageChange = vi.fn();
    render(<PagedList {...BASE_PROPS} page={23} onPageChange={handlePageChange} />);
    expect(button('Next')).not.toHaveAttribute('aria-disabled');

    await user.click(button('Next'));
    await user.keyboard('{Enter}');

    expect(button('Next')).toHaveAttribute('aria-disabled', 'true');
    expect(button('Next')).toHaveFocus();
    expect(handlePageChange).toHaveBeenCalledExactlyOnceWith(24);
  });

  it('shows the nearest page there is when the app gives one out of range', () => {
    const { rerender } = render(<Pagination {...BASE_PROPS} page={99} />);
    expect(button('24')).toHaveAttribute('aria-current', 'page');

    rerender(<Pagination {...BASE_PROPS} page={-3} />);
    expect(button('1')).toHaveAttribute('aria-current', 'page');

    // What Number() makes of a bad `?page=` in the address
    rerender(<Pagination {...BASE_PROPS} page={NaN} />);
    expect(button('1')).toHaveAttribute('aria-current', 'page');
  });

  it.each([0, 10])('renders nothing when %i items leave no other page to go to', (totalItems) => {
    const { container } = render(<Pagination {...BASE_PROPS} totalItems={totalItems} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('marks the sides where page numbers are left out', () => {
    const { container, rerender } = render(<Pagination {...BASE_PROPS} totalItems={90} />);
    expect(visibleGaps(container)).toHaveLength(1);

    rerender(<Pagination {...BASE_PROPS} totalItems={90} page={5} />);
    expect(visibleGaps(container)).toHaveLength(2);

    rerender(<Pagination {...BASE_PROPS} totalItems={90} maxPageNumbers={9} />);
    expect(visibleGaps(container)).toHaveLength(0);
  });

  it('gives page numbers a longer name when the app has one', () => {
    render(<Pagination {...BASE_PROPS} labels={{ ...LABELS, page: (page) => `Page ${page}` }} />);

    expect(button('Page 3')).toHaveTextContent('3');
  });

  it('adds the className of the caller to its own', () => {
    render(<Pagination {...BASE_PROPS} className="end" />);

    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass('end');
    expect(nav.classList.length).toBeGreaterThan(1);
  });
});

describe('Pagination go-to field', () => {
  it('shows from ten pages up, in place of the dots', () => {
    const { container, rerender } = render(<Pagination {...BASE_PROPS} totalItems={90} />);
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();

    rerender(<Pagination {...BASE_PROPS} totalItems={91} />);
    expect(goToField()).toBeInTheDocument();
    expect(visibleGaps(container)).toHaveLength(0);
  });

  it('shows from the number of pages the app sets, or never', () => {
    const { rerender } = render(<Pagination {...BASE_PROPS} totalItems={50} goToMinPages={5} />);
    expect(goToField()).toBeInTheDocument();

    rerender(<Pagination {...BASE_PROPS} goToMinPages={Infinity} />);
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  it('goes to the page typed, with Enter or its button, and empties', async () => {
    const user = userEvent.setup();
    const handlePageChange = vi.fn();
    render(<PagedList {...BASE_PROPS} onPageChange={handlePageChange} />);

    await user.type(goToField(), '17{Enter}');
    expect(button('17')).toHaveAttribute('aria-current', 'page');
    expect(goToField()).toHaveValue('');
    expect(goToField()).toHaveFocus();

    await user.type(goToField(), ' 24 ');
    await user.click(button('Go'));
    expect(button('24')).toHaveAttribute('aria-current', 'page');
    expect(handlePageChange.mock.calls).toEqual([[17], [24]]);
  });

  it.each(['0', '25', '-1', '2.5', 'two', ''])(
    'refuses "%s", says which pages there are and tells the app',
    async (typed) => {
      const user = userEvent.setup();
      const handlePageChange = vi.fn();
      const handleGoToError = vi.fn();
      render(
        <Pagination
          {...BASE_PROPS}
          onPageChange={handlePageChange}
          onGoToError={handleGoToError}
        />,
      );

      if (typed) await user.type(goToField(), typed);
      await user.click(button('Go'));

      expect(screen.getByRole('alert')).toHaveTextContent('Enter a page from 1 to 24');
      expect(goToField()).toBeInvalid();
      expect(goToField()).toHaveAccessibleDescription('Enter a page from 1 to 24');
      expect(goToField()).toHaveFocus();
      expect(handleGoToError).toHaveBeenCalledExactlyOnceWith(typed, 24);
      expect(handlePageChange).not.toHaveBeenCalled();
    },
  );

  it('replaces a refused number with the next one typed, and drops its error', async () => {
    const user = userEvent.setup();
    render(<Pagination {...BASE_PROPS} />);
    await user.type(goToField(), '99{Enter}');

    await user.keyboard('8');

    expect(goToField()).toHaveValue('8');
    expect(goToField()).toBeValid();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('drops a refused number and its error when the page changes another way', async () => {
    const user = userEvent.setup();
    render(<PagedList {...BASE_PROPS} />);
    await user.type(goToField(), '99{Enter}');

    await user.click(button('Next'));

    expect(goToField()).toHaveValue('');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('leaves the message to the app when it is given none', async () => {
    const user = userEvent.setup();
    const handleGoToError = vi.fn();
    render(
      <Pagination
        {...BASE_PROPS}
        labels={{ ...LABELS, goToError: () => '' }}
        onGoToError={handleGoToError}
      />,
    );

    await user.type(goToField(), '99{Enter}');

    expect(handleGoToError).toHaveBeenCalledExactlyOnceWith('99', 24);
    expect(goToField()).toBeInvalid();
    expect(goToField()).not.toHaveAttribute('aria-describedby');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('submits no form it sits in', async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn((event) => event.preventDefault());
    render(
      <form onSubmit={handleSubmit}>
        <PagedList {...BASE_PROPS} />
      </form>,
    );

    await user.type(goToField(), '7{Enter}');
    await user.click(button('Next'));
    await user.click(button('9'));

    expect(button('9')).toHaveAttribute('aria-current', 'page');
    expect(handleSubmit).not.toHaveBeenCalled();
  });
});
