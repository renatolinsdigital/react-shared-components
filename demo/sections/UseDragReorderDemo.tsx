import { useState } from 'react';
import { Button, useDragReorder } from 'react-shared-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const INITIAL_TASKS = [
  'Sketch the layout',
  'Pick the type scale',
  'Build the components',
  'Write the READMEs',
  'Ship the demo',
];

const CODE = `const { getItemProps, moveItem } = useDragReorder(tasks, setTasks);

<ol>
  {tasks.map((task, taskIndex) => (
    <li key={task} {...getItemProps(taskIndex)}>
      {task}
      <Button aria-label={\`Move \${task} up\`} onClick={() => moveItem(taskIndex, taskIndex - 1)}>
        ↑
      </Button>
      <Button aria-label={\`Move \${task} down\`} onClick={() => moveItem(taskIndex, taskIndex + 1)}>
        ↓
      </Button>
    </li>
  ))}
</ol>`;

export default function UseDragReorderDemo(heading: DemoHeading) {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const { draggedIndex, overIndex, getItemProps, moveItem } = useDragReorder(tasks, setTasks);

  return (
    <DemoSection
      {...heading}
      description="Drag-and-drop reordering for a list, on native HTML5 drag events. Spread its props onto each row; draggedIndex and overIndex are there for styling. Dragging needs a mouse, so moveItem drives the up and down buttons, for the keyboard and touch."
      code={CODE}
    >
      <ol className={demo.reorderList}>
        {tasks.map((task, taskIndex) => (
          <li
            key={task}
            {...getItemProps(taskIndex)}
            className={[
              demo.reorderItem,
              draggedIndex === taskIndex && demo.dragging,
              overIndex === taskIndex && demo.dropTarget,
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <span className={demo.dragHandle} aria-hidden="true">
              ⠿
            </span>
            <span className={demo.reorderText}>{task}</span>
            <Button
              type="button"
              variant="ghost"
              size="small"
              aria-label={`Move ${task} up`}
              onClick={() => moveItem(taskIndex, taskIndex - 1)}
            >
              ↑
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="small"
              aria-label={`Move ${task} down`}
              onClick={() => moveItem(taskIndex, taskIndex + 1)}
            >
              ↓
            </Button>
          </li>
        ))}
      </ol>
    </DemoSection>
  );
}
