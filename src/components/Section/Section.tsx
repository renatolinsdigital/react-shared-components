import React from 'react';
import styles from './Section.module.scss';

export interface SectionProps {
  children: React.ReactNode;
  variant?: 'dark' | 'elevated';
  noPadding?: boolean;
  className?: string;
  id?: string;
  /** The id of the section's heading. A named section is a landmark a screen reader can jump to. */
  'aria-labelledby'?: string;
  /** The section's name, for a section with no heading to point at. */
  'aria-label'?: string;
}

export default function Section({
  children,
  variant = 'dark',
  noPadding,
  className,
  id,
  'aria-labelledby': ariaLabelledBy,
  'aria-label': ariaLabel,
}: SectionProps) {
  const classes = [styles.section, styles[variant], noPadding && styles.noPadding, className]
    .filter(Boolean)
    .join(' ');
  return (
    <section className={classes} id={id} aria-labelledby={ariaLabelledBy} aria-label={ariaLabel}>
      {children}
    </section>
  );
}
