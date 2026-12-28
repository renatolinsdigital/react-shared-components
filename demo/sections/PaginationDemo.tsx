import { useState } from 'react';
import { Pagination, Select } from 'rl-react-components';
import type { PaginationLabels } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const POSTS = Array.from({ length: 96 }, (_, index) => `Post number ${index + 1}`);

const PAGE_SIZES = [
  { value: '4', label: '4 per page' },
  { value: '8', label: '8 per page' },
  { value: '16', label: '16 per page' },
];

const LABELS: PaginationLabels = {
  previous: 'Previous',
  next: 'Next',
  page: (page) => `Page ${page}`,
  goTo: 'Go to',
  goToSubmit: 'Go to the page',
  goToError: (pageCount) => `Enter a page from 1 to ${pageCount}`,
};

const CODE = `const [page, setPage] = useState(1);
const visiblePosts = posts.slice((page - 1) * 4, page * 4);

<Pagination
  label="Pages of posts"
  page={page}
  totalItems={posts.length}
  pageSize={4}
  onPageChange={setPage}
  labels={{
    previous: 'Previous',
    next: 'Next',
    page: (page) => \`Page \${page}\`,
    goTo: 'Go to',
    goToSubmit: 'Go to the page',
    goToError: (pageCount) => \`Enter a page from 1 to \${pageCount}\`,
  }}
/>

// Up to ten page numbers, and the go-to field only from 20 pages up
<Pagination {...props} maxPageNumbers={10} goToMinPages={20} />

// Hears of each number that is not a page, such as to log it
<Pagination {...props} onGoToError={(value, pageCount) => report(value, pageCount)} />`;

export default function PaginationDemo(heading: DemoHeading) {
  const [page, setPage] = useState(12);
  const [pageSize, setPageSize] = useState(4);
  const [shortPage, setShortPage] = useState(2);
  const [widePage, setWidePage] = useState(1);
  const firstIndex = (page - 1) * pageSize;
  const visiblePosts = POSTS.slice(firstIndex, firstIndex + pageSize);

  const changePageSize = (nextSize: number) => {
    setPageSize(nextSize);
    // The page that holds the first post on screen, so the reader keeps their place
    setPage(Math.floor(firstIndex / nextSize) + 1);
  };

  return (
    <DemoSection
      {...heading}
      description="Moves through the pages of a list. It works the pages out from the number of items and the page size, and the app keeps the current one. From ten pages up, a field goes to a page by its number: try 99 to see it refused."
      code={CODE}
    >
      <div className={demo.stack}>
        <div className={demo.stack}>
          <div className={demo.row}>
            <Select
              compact
              aria-label="Posts per page"
              options={PAGE_SIZES}
              value={String(pageSize)}
              onChange={(event) => changePageSize(Number(event.target.value))}
            />
            <span className={demo.rangeText}>
              {firstIndex + 1} to {firstIndex + visiblePosts.length} of {POSTS.length}
            </span>
          </div>
          <ul className={demo.pagedPosts}>
            {visiblePosts.map((post) => (
              <li key={post} className={demo.postItem}>
                {post}
              </li>
            ))}
          </ul>
          <Pagination
            label="Pages of posts"
            page={page}
            totalItems={POSTS.length}
            pageSize={pageSize}
            onPageChange={setPage}
            labels={LABELS}
          />
        </div>
        <div>
          <p className={demo.caption}>Under ten pages: dots stand for the numbers left out</p>
          <Pagination
            label="A short list"
            page={shortPage}
            totalItems={80}
            onPageChange={setShortPage}
            labels={LABELS}
          />
        </div>
        <div>
          <p className={demo.caption}>maxPageNumbers=10, goToMinPages=20</p>
          <Pagination
            label="Ten numbers"
            page={widePage}
            totalItems={100}
            onPageChange={setWidePage}
            labels={LABELS}
            maxPageNumbers={10}
            goToMinPages={20}
          />
        </div>
      </div>
    </DemoSection>
  );
}
