'use client';
import Button from '../Button';
import GoToPage from './GoToPage';
import { countPages, nearestPage, pagesAround } from './pageMath';
import styles from './Pagination.module.scss';

/** The words of the control, so the caller can give them in the page's language. */
export interface PaginationLabels {
  /** The button to the page before. On a narrow screen only its chevron shows. */
  previous: string;
  /** The button to the page after. On a narrow screen only its chevron shows. */
  next: string;
  /** Shown inside the go-to field, which it names, such as "Go to". */
  goTo: string;
  /** The name of the arrow button in the go-to field, and its tooltip. */
  goToSubmit: string;
  /**
   * Shown under the go-to field when what was typed is not one of the pages, such as "Enter a
   * page from 1 to 24". Return an empty string to show it elsewhere, through `onGoToError`.
   */
  goToError: (pageCount: number) => string;
  /** A longer name for each page number, for screen readers, such as "Page 3". */
  page?: (page: number) => string;
}

export interface PaginationProps {
  /** The current page, from 1. The app keeps it. */
  page: number;
  /** How many items there are over all the pages. */
  totalItems: number;
  /** How many items a page holds. Default: 10. */
  pageSize?: number;
  /** Called with the page the visitor asks for. Never with the current one. */
  onPageChange: (page: number) => void;
  /** Names the navigation landmark for screen readers, such as "Pages of posts". */
  label: string;
  labels: PaginationLabels;
  /** The most page numbers shown at once, around the current page. Default: 3. */
  maxPageNumbers?: number;
  /** The go-to field shows from this many pages up. `Infinity` never shows it. Default: 10. */
  goToMinPages?: number;
  /** Called with what was typed in the go-to field when it is not one of the pages. */
  onGoToError?: (value: string, pageCount: number) => void;
  className?: string;
}

function StepChevron({ path }: { path: string }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
    </svg>
  );
}

/** Dots for page numbers left out. With none left out on their side, they only keep their room. */
function Gap({ isEmpty }: { isEmpty: boolean }) {
  return (
    <span
      className={[styles.gap, isEmpty && styles.emptyGap].filter(Boolean).join(' ')}
      aria-hidden="true"
    >
      <svg
        width={20}
        height={20}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        // Heavier than an icon's line: a dot of that width is fainter than the digits beside it
        strokeWidth={2.4}
        strokeLinecap="round"
        focusable="false"
      >
        <path d="M6 12h.01M12 12h.01M18 12h.01" />
      </svg>
    </span>
  );
}

/** Moves through the pages of a list. It holds no page of its own: the app passes the current one. */
export default function Pagination({
  page,
  totalItems,
  pageSize = 10,
  onPageChange,
  label,
  labels,
  maxPageNumbers = 3,
  goToMinPages = 10,
  onGoToError,
  className,
}: PaginationProps) {
  const pageCount = countPages(totalItems, pageSize);
  if (pageCount <= 1) return null;

  const currentPage = nearestPage(page, pageCount);
  const pageNumbers = pagesAround(currentPage, pageCount, maxPageNumbers);
  const hasGoTo = pageCount >= goToMinPages;
  // The go-to field reaches every page left out, so it takes the place of the dots
  const hasGaps = !hasGoTo && pageNumbers.length < pageCount;
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === pageCount;

  const goTo = (target: number) => {
    if (target !== currentPage) onPageChange(target);
  };

  return (
    <nav className={[styles.pagination, className].filter(Boolean).join(' ')} aria-label={label}>
      {/* At an end, a step is aria-disabled: `disabled` would drop the focus of a visitor who
          pressed it to get there */}
      <Button
        type="button"
        variant="ghost"
        className={styles.step}
        aria-disabled={isFirstPage || undefined}
        onClick={isFirstPage ? undefined : () => goTo(currentPage - 1)}
      >
        <StepChevron path="m15 6-6 6 6 6" />
        <span className={styles.stepLabel}>{labels.previous}</span>
      </Button>

      <div className={styles.numbers}>
        {hasGaps && <Gap isEmpty={pageNumbers[0] === 1} />}
        <ul className={styles.pages}>
          {pageNumbers.map((pageNumber) => (
            <li key={pageNumber} className={styles.page}>
              <button
                type="button"
                className={styles.pageNumber}
                aria-label={labels.page?.(pageNumber)}
                aria-current={pageNumber === currentPage ? 'page' : undefined}
                onClick={() => goTo(pageNumber)}
              >
                {pageNumber}
              </button>
            </li>
          ))}
        </ul>
        {hasGaps && <Gap isEmpty={pageNumbers[pageNumbers.length - 1] === pageCount} />}
      </div>

      {hasGoTo && (
        <GoToPage
          page={currentPage}
          pageCount={pageCount}
          labels={labels}
          onGoTo={goTo}
          onError={onGoToError}
        />
      )}

      <Button
        type="button"
        variant="ghost"
        className={styles.step}
        aria-disabled={isLastPage || undefined}
        onClick={isLastPage ? undefined : () => goTo(currentPage + 1)}
      >
        <span className={styles.stepLabel}>{labels.next}</span>
        <StepChevron path="m9 6 6 6-6 6" />
      </Button>
    </nav>
  );
}
