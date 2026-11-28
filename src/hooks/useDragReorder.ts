import { useState } from 'react';
import type { DragEvent } from 'react';

/**
 * Drag-and-drop reordering for a list, using native HTML5 drag events.
 * Spread `getItemProps(index)` onto each row. `onReorder` receives the items in their new
 * order after a drop; `draggedIndex` and `overIndex` are there for styling the rows.
 * Dragging needs a mouse, so `moveItem` reorders without one: wire it to buttons such as
 * "Move up" and "Move down".
 */
export function useDragReorder<Item>(items: Item[], onReorder: (reorderedItems: Item[]) => void) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const resetDrag = () => {
    setDraggedIndex(null);
    setOverIndex(null);
  };

  // Moves one item to another position. A position outside the list does nothing, so "Move up"
  // on the first row needs no check of its own.
  const moveItem = (fromIndex: number, toIndex: number) => {
    const isInList = (index: number) => index >= 0 && index < items.length;
    if (fromIndex === toIndex || !isInList(fromIndex) || !isInList(toIndex)) return;

    const reorderedItems = [...items];
    const [movedItem] = reorderedItems.splice(fromIndex, 1);
    reorderedItems.splice(toIndex, 0, movedItem);
    onReorder(reorderedItems);
  };

  const getItemProps = (index: number) => ({
    draggable: true,
    onDragStart: (event: DragEvent<HTMLElement>) => {
      event.dataTransfer.effectAllowed = 'move';
      setDraggedIndex(index);
    },
    onDragOver: (event: DragEvent<HTMLElement>) => {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      if (draggedIndex !== null && draggedIndex !== index) setOverIndex(index);
    },
    onDragEnd: resetDrag,
    onDrop: (event: DragEvent<HTMLElement>) => {
      event.preventDefault();
      if (draggedIndex !== null) moveItem(draggedIndex, index);
      resetDrag();
    },
  });

  return { draggedIndex, overIndex, getItemProps, moveItem };
}
