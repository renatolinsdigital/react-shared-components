import React from 'react';

import styles from './LevelChip.module.scss';

export interface LevelChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** What the level is of, such as "React". */
  label: string;
  /** How many dots are filled, from 0 to `max`. */
  level: number;
  /** How many dots there are. Default: 5. */
  max?: number;
  /** What screen readers read for the dots, and their tooltip, such as "Level 4 of 5". */
  levelLabel: string;
}

/** A small chip with a name and its level in dots, such as a skill and how well it is known. */
export default function LevelChip({
  label,
  level,
  max = 5,
  levelLabel,
  className,
  ...props
}: LevelChipProps) {
  const dotCount = Math.max(1, Math.floor(max));
  const filledCount = Math.min(Math.max(Math.floor(level), 0), dotCount);

  return (
    <span {...props} className={[styles.levelChip, className].filter(Boolean).join(' ')}>
      <span className={styles.label}>{label}</span>
      <span className={styles.dots} role="img" aria-label={levelLabel} title={levelLabel}>
        {Array.from({ length: dotCount }, (_, index) => (
          <span key={index} className={index < filledCount ? styles.filledDot : styles.dot} />
        ))}
      </span>
    </span>
  );
}
