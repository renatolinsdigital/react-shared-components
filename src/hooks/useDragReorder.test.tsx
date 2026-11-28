import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { useDragReorder } from './useDragReorder';

function ReorderableList({
  items,
  onReorder,
}: {
  items: string[];
  onReorder: (reorderedItems: string[]) => void;
}) {
  const { getItemProps } = useDragReorder(items, onReorder);
  return (
    <ul>
      {items.map((item, itemIndex) => (
        <li key={item} {...getItemProps(itemIndex)}>
          {item}
        </li>
      ))}
    </ul>
  );
}

// The keyboard way: a pair of buttons on each row, wired to moveItem
function ListWithMoveButtons({
  items,
  onReorder,
}: {
  items: string[];
  onReorder: (reorderedItems: string[]) => void;
}) {
  const { moveItem } = useDragReorder(items, onReorder);
  return (
    <ul>
      {items.map((item, itemIndex) => (
        <li key={item}>
          {item}
          <button type="button" onClick={() => moveItem(itemIndex, itemIndex - 1)}>
            Move {item} up
          </button>
          <button type="button" onClick={() => moveItem(itemIndex, itemIndex + 1)}>
            Move {item} down
          </button>
        </li>
      ))}
    </ul>
  );
}

function dragOnto(draggedText: string, targetText: string) {
  const dataTransfer = { effectAllowed: '', dropEffect: '' };
  fireEvent.dragStart(screen.getByText(draggedText), { dataTransfer });
  fireEvent.dragOver(screen.getByText(targetText), { dataTransfer });
  fireEvent.drop(screen.getByText(targetText), { dataTransfer });
}

describe('useDragReorder', () => {
  it('moves the dragged item to where it was dropped', () => {
    const onReorder = vi.fn();
    render(<ReorderableList items={['first', 'second', 'third']} onReorder={onReorder} />);

    dragOnto('first', 'third');

    expect(onReorder).toHaveBeenCalledWith(['second', 'third', 'first']);
  });

  it('moves an item up the list as well', () => {
    const onReorder = vi.fn();
    render(<ReorderableList items={['first', 'second', 'third']} onReorder={onReorder} />);

    dragOnto('third', 'first');

    expect(onReorder).toHaveBeenCalledWith(['third', 'first', 'second']);
  });

  it('does nothing when an item is dropped on itself', () => {
    const onReorder = vi.fn();
    render(<ReorderableList items={['first', 'second']} onReorder={onReorder} />);

    dragOnto('first', 'first');

    expect(onReorder).not.toHaveBeenCalled();
  });

  it('reorders from the keyboard through moveItem', async () => {
    const onReorder = vi.fn();
    const user = userEvent.setup();
    render(<ListWithMoveButtons items={['first', 'second', 'third']} onReorder={onReorder} />);

    screen.getByRole('button', { name: 'Move first down' }).focus();
    await user.keyboard('{Enter}');

    expect(onReorder).toHaveBeenCalledWith(['second', 'first', 'third']);
  });

  it('does nothing when moveItem points past either end of the list', async () => {
    const onReorder = vi.fn();
    const user = userEvent.setup();
    render(<ListWithMoveButtons items={['first', 'second']} onReorder={onReorder} />);

    await user.click(screen.getByRole('button', { name: 'Move first up' }));
    await user.click(screen.getByRole('button', { name: 'Move second down' }));

    expect(onReorder).not.toHaveBeenCalled();
  });
});
