# Hooks

Two small hooks with no UI of their own. Each one is exported from the package root.

```ts
import { useDragReorder, useRotatingMessage } from 'react-shared-components';
```

---

## useDragReorder

Drag-and-drop reordering for a list, on native HTML5 drag events. No library, no wrapper
elements: spread its props onto each row. `moveItem` reorders without dragging, for the keyboard
and touch.

```tsx
const [tasks, setTasks] = useState(['Sketch', 'Build', 'Ship']);
const { draggedIndex, overIndex, getItemProps } = useDragReorder(tasks, setTasks);

<ol>
  {tasks.map((task, taskIndex) => (
    <li
      key={task}
      {...getItemProps(taskIndex)}
      className={overIndex === taskIndex ? styles.dropTarget : undefined}
    >
      {task}
    </li>
  ))}
</ol>
```

| Argument    | Type                               | Description                                             |
| ----------- | ---------------------------------- | ------------------------------------------------------- |
| `items`     | `Item[]`                           | The list as it is now.                                  |
| `onReorder` | `(reorderedItems: Item[]) => void` | Called after a drop, with the items in their new order. |

Returns:

| Field          | Type                       | Description                                                 |
| -------------- | -------------------------- | ----------------------------------------------------------- |
| `getItemProps` | `(index: number) => props` | `draggable` and the four drag handlers, for each row.       |
| `draggedIndex` | `number \| null`           | The row being dragged, for styling.                         |
| `overIndex`    | `number \| null`           | The row the drag hovers over, for styling.                  |
| `moveItem`     | `(from, to) => void`       | Moves one item to another position, then calls `onReorder`. |

- Dropping a row on itself does nothing and does not call `onReorder`.
- The hook never mutates `items`: it hands `onReorder` a new array.
- `moveItem` to a position outside the list does nothing, so "Move up" on the first row needs no
  check of its own.

### Accessibility

HTML5 drag events need a mouse: the keyboard cannot drag, and most touch screens do not fire them.
Give each row buttons wired to `moveItem`, each named for its row:

```tsx
const { getItemProps, moveItem } = useDragReorder(tasks, setTasks);

<li key={task} {...getItemProps(taskIndex)}>
  {task}
  <Button type="button" aria-label={`Move ${task} up`} onClick={() => moveItem(taskIndex, taskIndex - 1)}>
    ↑
  </Button>
  <Button type="button" aria-label={`Move ${task} down`} onClick={() => moveItem(taskIndex, taskIndex + 1)}>
    ↓
  </Button>
</li>
```

With a stable `key` per item, the moved row keeps its DOM node, so focus stays on the button
that was pressed and the visitor can press it again.

---

## useRotatingMessage

Cycles through a list of messages on a timer, with a moment to fade each one out before the
next appears. Made for status lines such as "Open to new projects".

```tsx
const { message, isFading } = useRotatingMessage(statusMessages, 5000);

<p className={isFading ? styles.hidden : styles.shown}>{message}</p>
```

```scss
.shown,
.hidden {
  transition: opacity 300ms ease;
}

.hidden {
  opacity: 0;
}
```

| Argument     | Type       | Default  | Description                         |
| ------------ | ---------- | -------- | ----------------------------------- |
| `messages`   | `string[]` | required | The messages, in order.             |
| `intervalMs` | `number`   | `10000`  | Time between one swap and the next. |
| `paused`     | `boolean`  | `false`  | Holds the current message.          |

Returns `{ message, isFading }`:

- `message` is the current message, or `''` for an empty list.
- `isFading` turns true 300ms before each swap and false as the next message arrives. Match the
  fade in your CSS to those 300ms.

Behaviour:

- A list of one message stays still: no timer runs.
- After the last message it wraps around to the first.
- If the list shrinks below the current position, the position wraps around the shorter list, so
  it never shows nothing.
- While `paused` no timer runs. A pause during a fade brings the message back, and the next swap
  comes a full `intervalMs` after the pause ends.

### Accessibility

- Text that changes on its own for more than five seconds should come with a way to pause it
  (WCAG 2.2.2). Pass `paused` from a pause button, or from hover and focus on the text.
- Do not put the message in a live region: a screen reader would read every swap aloud.
- The fade is the caller's CSS. Under `prefers-reduced-motion: reduce` it can drop the transition,
  so the text swaps at once.
