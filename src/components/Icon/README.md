# Icon

A small set of line icons, drawn to the rules of the system: a 24px grid, a 1.7 stroke with round
ends, no fill, in `currentColor`. Each icon takes the colour of the text around it and follows it
through both modes and every state.

The set covers common interface marks. An app that needs more can bring its own icons, or
another set, drawn the same way: every component that takes an icon takes any React element. The
rules are under [Iconography](../../../docs/design-system.md#iconography).

## Usage

```tsx
import { Button, Card, Icon } from 'rl-react-components';

// Beside words, which give the meaning
<Button type="button" variant="secondary">
  <Icon name="bell" size={16} /> Notify me
</Button>

// In a component's icon prop
<Card icon={<Icon name="document" />} title="Docs" description="Guides and references." />

// Alone in a control: the control needs a name of its own
<Button type="button" variant="ghost" aria-label="Copy the code">
  <Icon name="copy" />
</Button>
```

`ICON_NAMES` lists every name, in a stable order, and `IconName` is their type:

```tsx
import { ICON_NAMES, Icon, type IconName } from 'rl-react-components';

const navIcon: IconName = 'compass';

ICON_NAMES.map((name) => <Icon key={name} name={name} size={24} />);
```

## The set

`sun`, `moon`, `copy`, `check`, `arrowRight`, `arrowUpRight`, `code`, `book`, `layout`,
`compass`, `input`, `tag`, `document`, `bell`, `sparkle`, `braces`, `type`, `plus`, `cross`,
`pencil`, `trash`, `download`, `upload`, `envelope`, `arrowUp`, `arrowDown`, `chevronDown`,
`sliders`, `list`, `columns`, `barChart`, `archive`.

Each is named for what it draws, not for what it stands for in one app: `braces` is a pair of
curly brackets, `input` an empty text field with its cursor.

## Props

| Prop        | Type       | Default  | Description                                                               |
| ----------- | ---------- | -------- | ------------------------------------------------------------------------- |
| `name`      | `IconName` | required | Which icon to draw.                                                       |
| `size`      | `number`   | `18`     | Width and height in pixels. Size it to the text beside it (see below).    |
| `className` | `string`   | none     | Added after the icon's own class. A `color` there recolours the icon too. |

Sized to the text beside it, a little taller than its letters: 13 beside `SideNav`'s group titles,
15 beside its links, 16 beside a button's label, 18 beside body text and in a `Card`'s icon tile,
24 on its own. The icon keeps that size in a flex row (`flex-shrink: 0`).

## Accessibility

- An icon only decorates. It carries `aria-hidden="true"` and `focusable="false"`, so a screen
  reader skips it and the name comes from the words beside it.
- An icon alone in a `Button` or a link gives that control no name: put one on the control with
  `aria-label`, as in the example above.
- Its colour says nothing to a screen reader either: say in words what a red or green icon means.
