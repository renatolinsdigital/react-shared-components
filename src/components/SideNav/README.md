# SideNav

A vertical menu of links. Links can stand alone or sit in titled groups, and a link or a group
can have an icon. The current link is highlighted with an accent bar and background.

It has no width, position or spacing of its own. It fills the width of whatever holds it, and
that element decides the rest: a sticky column that scrolls on its own, a drawer, a panel. The
demo page's sidebar is one.

## Usage

```tsx
import { SideNav } from 'react-shared-components';
import type { SideNavProps } from 'react-shared-components';

const items: SideNavProps['items'] = [
  { label: 'Introduction', href: '/docs', icon: <BookIcon /> },
  {
    title: 'Guides',
    icon: <DocumentIcon />,
    items: [
      { label: 'Installing', href: '/docs/installing' },
      { label: 'Theming', href: '/docs/theming' },
    ],
  },
  { label: 'Release notes', href: '/docs/releases' },
];

<aside className="sidebar">
  <SideNav label="Documentation" items={items} activeHref={pathname} />
</aside>

// Links to sections of one page
<SideNav label="On this page" items={sections} activeHref={`#${activeId}`} ariaCurrent="location" />

// Through a router's link component
<SideNav label="Documentation" items={items} activeHref={pathname} as={RouterLink} />
```

## Props

| Prop          | Type                              | Default  | Description                                             |
| ------------- | --------------------------------- | -------- | ------------------------------------------------------- |
| `label`       | `string`                          | required | Names the navigation landmark for screen readers.       |
| `items`       | `(SideNavItem \| SideNavGroup)[]` | required | Links and groups of links, in order.                    |
| `activeHref`  | `string \| null`                  | none     | The `href` of the link to highlight.                    |
| `ariaCurrent` | `'page' \| 'location'`            | `'page'` | What the highlighted link's `aria-current` says.        |
| `as`          | `ElementType`                     | `'a'`    | The link element or component, such as a router's link. |
| `onItemClick` | `(item, event) => void`           | none     | Called when a link is clicked, before it navigates.     |
| `className`   | `string`                          | none     | Added to the `<nav>` after the internal class.          |

### Items and groups

An entry with `items` is a group; any other entry is a link.

| `SideNavItem` | Type        | Description                                        |
| ------------- | ----------- | -------------------------------------------------- |
| `label`       | `ReactNode` | The link's text.                                   |
| `href`        | `string`    | Where it goes. Also what `activeHref` matches.     |
| `icon`        | `ReactNode` | Optional. Shown before the label. Pass about 15px. |

| `SideNavGroup` | Type            | Description                                        |
| -------------- | --------------- | -------------------------------------------------- |
| `title`        | `ReactNode`     | Shown above the group's links, in small capitals.  |
| `icon`         | `ReactNode`     | Optional. Shown before the title. Pass about 13px. |
| `items`        | `SideNavItem[]` | The group's links, in order.                       |

Groups hold links, not other groups: the menu is one level deep.

## The current link

`activeHref` is compared with each link's `href`, and the link that matches is highlighted and
gets `aria-current`. Each `href` should appear once, or every match is highlighted. The menu
holds no state: the app passes the current path, or for a page of sections, the anchor of the
section in view. To highlight a parent for its child pages, such as `/docs/guides` while on
`/docs/guides/theming`, work out which `href` that is and pass it.

`ariaCurrent` picks the word: `'page'` for links to pages, `'location'` for links to sections of
one page, as on the demo page.

## Links and routers

Each link renders an `<a>`. To navigate through a router instead of loading a new page, pass the
router's link component as `as`: each link hands it `href`, `className`, `aria-current`,
`onClick` and its children, and the component renders the `<a>`.

`onItemClick` receives the item and the click event before the link navigates. Use it to close a
drawer that holds the menu, or call `event.preventDefault()` to handle the navigation yourself.

## Layout

- The `<nav>` is `width: 100%` and has no margin, padding, border, position or height. Its height
  is its content's.
- For a sidebar that stays in place while the page scrolls, make the element around the menu
  sticky with a fixed height and `overflow-y: auto`, and give it the padding.
- Long labels wrap inside the column rather than overflowing it.
- The menu does not scroll its container to keep the current link in view, since it does not know
  which element scrolls. The current link carries `aria-current`, so the app can find it with
  `querySelector('[aria-current]')` and scroll its own container.

## Accessibility

- The menu is a navigation landmark named by `label`, which is required: a page usually has more
  than one, and the name tells them apart.
- Each group is a list named by its title, so a screen reader says "Guides, list, 2 items" as
  focus enters it.
- The current link reports `aria-current`, so a screen reader says "current page" or "current
  location" with it.
- Icons are decorative and hidden from screen readers. Say what an icon means in the label or the
  title.
- Keyboard focus shows the browser's focus ring and the hover background.
- With reduced motion, the accent bar appears at once instead of growing.
