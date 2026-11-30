# Tabs

A row of tabs, one of them selected, with that tab's panel under the row. For parts of one screen
that are looked at one at a time, such as the sections of an editor. To go to another page, use
links, such as [`SideNav`](../SideNav/README.md).

## Usage

```tsx
import { Tabs } from 'rl-react-components';

<Tabs
  label="Curriculum sections"
  items={[
    { id: 'profile', label: 'Profile', content: <ProfileForm /> },
    { id: 'skills', label: 'Skills', icon: <SparkleIcon />, content: <SkillList /> },
  ]}
/>

// The app keeps the selection, such as to put it in the address
<Tabs label="Settings" items={sections} activeId={section} onChange={setSection} />
```

## Props

| Prop              | Type                           | Default   | Description                                       |
| ----------------- | ------------------------------ | --------- | ------------------------------------------------- |
| `label`           | `string`                       | required  | Names the row of tabs for screen readers.         |
| `items`           | `{ id, label, icon, content }` | required  | An array, in order. `icon` is optional.           |
| `activeId`        | `string`                       | none      | The selected tab, kept by the app.                |
| `defaultActiveId` | `string`                       | the first | The tab selected at first, without `activeId`.    |
| `onChange`        | `(id: string) => void`         | none      | Called with the id of each tab the visitor picks. |
| `className`       | `string`                       | none      | Added to the outer element.                       |

## Behaviour

- Only the selected tab's `content` is rendered. A panel that is left unmounts, so keep what must
  survive a change of tab, such as a half-written form, in the app.
- An id that no item has, such as one just removed, selects the first tab.
- With server rendering, the selected panel is in the server's HTML. Picking another tab needs
  the page's scripts.
- The row scrolls sideways when the tabs do not fit.

## Accessibility

- It follows the tabs pattern: a `tablist` named by `label`, tabs that report `aria-selected`,
  and a `tabpanel` for each, named by its tab.
- Tab reaches the row once, at the selected tab, and then the panel. The left and right arrows
  move along the row and wrap around, Home and End go to the first and last, and the tab reached
  is selected at once. Arrows held with Alt, Ctrl, Command or Shift are left to the browser.
- The arrows follow the left to right order in a right to left page too.
- Keyboard focus shows as an accent outline. In forced colours, the selected tab is underlined
  in the system's highlight colour.
- Icons are decorative and hidden from screen readers, so every tab needs words in its `label`.
