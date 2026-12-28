# Pagination

Moves through the pages of a long list: a step back and a step on, the page numbers around the
current one, and from ten pages up a field that goes to a page by its number.

It holds no page of its own. The app passes the current page and the number of items, and hears
which page the visitor asks for.

## Usage

```tsx
import { Pagination } from 'rl-react-components';
import type { PaginationLabels } from 'rl-react-components';

const labels: PaginationLabels = {
  previous: 'Previous',
  next: 'Next',
  page: (page) => `Page ${page}`,
  goTo: 'Go to',
  goToSubmit: 'Go to the page',
  goToError: (pageCount) => `Enter a page from 1 to ${pageCount}`,
};

const PAGE_SIZE = 20;

function PostList({ posts }: { posts: Post[] }) {
  const [page, setPage] = useState(1);
  const visiblePosts = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <PostTable posts={visiblePosts} />
      <Pagination
        label="Pages of posts"
        page={page}
        totalItems={posts.length}
        pageSize={PAGE_SIZE}
        onPageChange={setPage}
        labels={labels}
      />
    </>
  );
}
```

When a server sends one page at a time, pass the total it reports, and ask it for the page in
`onPageChange`:

```tsx
<Pagination
  label="Pages of orders"
  page={page}
  totalItems={response.total}
  pageSize={50}
  onPageChange={loadPage}
  labels={labels}
/>
```

## Props

| Prop             | Type                         | Default  | Description                                                       |
| ---------------- | ---------------------------- | -------- | ----------------------------------------------------------------- |
| `page`           | `number`                     | required | The current page, from 1. The app keeps it.                       |
| `totalItems`     | `number`                     | required | How many items there are over all the pages.                      |
| `onPageChange`   | `(page: number) => void`     | required | Called with the page asked for. Never with the current one.       |
| `label`          | `string`                     | required | Names the navigation landmark for screen readers.                 |
| `labels`         | `PaginationLabels`           | required | The words of the control: see below.                              |
| `pageSize`       | `number`                     | `10`     | How many items a page holds.                                      |
| `maxPageNumbers` | `number`                     | `3`      | The most page numbers shown at once, around the current page.     |
| `goToMinPages`   | `number`                     | `10`     | The go-to field shows from this many pages up. `Infinity`: never. |
| `onGoToError`    | `(value, pageCount) => void` | none     | Called with what was typed in the go-to field when it is refused. |
| `className`      | `string`                     | none     | Added to the `<nav>` after the internal class.                    |

### Labels

| Label        | Type                            | Description                                                       |
| ------------ | ------------------------------- | ----------------------------------------------------------------- |
| `previous`   | `string`                        | The button to the page before.                                    |
| `next`       | `string`                        | The button to the page after.                                     |
| `goTo`       | `string`                        | Shown inside the go-to field, which it names.                     |
| `goToSubmit` | `string`                        | The name of the arrow button in the go-to field, and its tooltip. |
| `goToError`  | `(pageCount: number) => string` | The message under the go-to field when a number is refused.       |
| `page`       | `(page: number) => string`      | Optional. A longer name for each number, for screen readers.      |

## Pages and page numbers

- The number of pages is `totalItems` over `pageSize`, rounded up. With one page or none there is
  nowhere to go, and nothing is rendered.
- `maxPageNumbers` is a limit: a list of four pages shows four numbers, even with a limit of ten.
  The numbers keep the current page in the middle, except near either end of the list.
- Dots stand for the numbers left out on each side. A side with none left out keeps the room of
  its dots, so "next" stays under the pointer of a visitor who presses it again and again.
- A `page` past the last one, such as after a filter shortens the list, shows as the last page,
  and one that is no number shows as page 1. The app's own `page` does not change, so set it back
  when the list changes.
- When the visitor can change the page size, `Math.floor(((page - 1) * oldSize) / newSize) + 1`
  is the page that holds the item they were at.

## The go-to field

From `goToMinPages` pages up, a field takes the place of the dots. The visitor types a page and
presses Enter or the arrow button.

- Anything but a whole number from 1 to the last page is refused: `onPageChange` is not called,
  the field turns red, and the message from `goToError` shows under it.
- `onGoToError` hears of it too, with what was typed and the number of pages. To show the error
  elsewhere, such as in a toast, return an empty string from `goToError` and use `onGoToError`.
- The error goes as soon as the visitor types again, or the page changes.
- What is being typed, and whether it was refused, is all the component remembers.
- The field depends only on the number of pages. When `maxPageNumbers` already shows every page,
  raise `goToMinPages` to leave it out.

## Layout

- The row is as wide as its content and sets no margin. To centre it, or push it to one side, use
  the element around it.
- On a screen narrower than 640px the steps show only their chevrons, and the go-to field sits on
  a row of its own under the numbers.
- It is not a `<form>`, so it can sit inside one, and no part of it submits that form.

## Accessibility

- It is a navigation landmark named by `label`, which is required: a page can hold more than one.
- The current page reports `aria-current`, so a screen reader says "current page" with it.
- At either end of the list, the step that leads nowhere is dimmed and `aria-disabled`. It is not
  `disabled`, so a visitor who reached the end by pressing it keeps their place on the page.
- A refused number is announced, describes the field (`aria-describedby`) and sets
  `aria-invalid`. The focus goes to the field with the number selected, ready to be typed over.
- The go-to field asks for the number keypad on a touch screen. Some keypads have no Enter, so the
  arrow button is always there.
- Buttons keep the browser's own focus ring, and the field shows the accent one. In forced
  colours, the current page takes the system's highlight colour.
- Changing the page moves no focus and announces nothing beyond the current page. Where the
  top of the list is out of sight, scroll to it, or move the focus there, in `onPageChange`.

## Print

The current page keeps its accent fill in print, which marks it.
