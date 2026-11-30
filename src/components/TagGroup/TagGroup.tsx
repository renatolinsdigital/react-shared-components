'use client';

import Tag from '../Tag';
import styles from './TagGroup.module.scss';

export interface TagGroupOption {
  value: string;
  label: string;
}

interface TagGroupBaseProps {
  /** Shown above the tags. It names the group. */
  label: string;
  options: TagGroupOption[];
  className?: string;
}

/** Several tags can be picked, or with `selection="single"` one at most. */
export type TagGroupProps = TagGroupBaseProps &
  (
    | {
        selection?: 'multiple';
        /** The values picked, in the order they were picked. */
        selected: string[];
        onChange: (selected: string[]) => void;
      }
    | {
        selection: 'single';
        selected: string | null;
        /** Gets null when the picked tag is pressed again. */
        onChange: (selected: string | null) => void;
      }
  );

export default function TagGroup(props: TagGroupProps) {
  const { label, options, className } = props;

  const isSelected = (value: string) =>
    props.selection === 'single' ? props.selected === value : props.selected.includes(value);

  const toggle = (value: string) => {
    if (props.selection === 'single') {
      props.onChange(props.selected === value ? null : value);
      return;
    }
    props.onChange(
      props.selected.includes(value)
        ? props.selected.filter((selectedValue) => selectedValue !== value)
        : [...props.selected, value],
    );
  };

  return (
    <fieldset className={[styles.tagGroup, className].filter(Boolean).join(' ')}>
      <legend className={styles.label}>{label}</legend>
      <div className={styles.tags}>
        {options.map((option) => (
          <Tag
            key={option.value}
            label={option.label}
            active={isSelected(option.value)}
            onClick={() => toggle(option.value)}
          />
        ))}
      </div>
    </fieldset>
  );
}
