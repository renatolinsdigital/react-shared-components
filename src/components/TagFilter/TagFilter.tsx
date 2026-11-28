'use client';

import Tag from '../Tag';
import styles from './TagFilter.module.scss';

export interface TagFilterProps {
  tags: string[];
  activeTag: string | null;
  onTagClick: (tag: string | null) => void;
  /** The text of the chip that clears the filter, such as "All". */
  allLabel: string;
  /** Names the row as a group for screen readers, such as "Filter posts by topic". */
  groupLabel?: string;
}

export default function TagFilter({
  tags,
  activeTag,
  onTagClick,
  allLabel,
  groupLabel,
}: TagFilterProps) {
  return (
    <div
      className={styles.tagFilter}
      role={groupLabel ? 'group' : undefined}
      aria-label={groupLabel}
    >
      <Tag label={allLabel} active={activeTag === null} onClick={() => onTagClick(null)} />
      {tags.map((tag) => (
        <Tag key={tag} label={tag} active={activeTag === tag} onClick={() => onTagClick(tag)} />
      ))}
    </div>
  );
}
