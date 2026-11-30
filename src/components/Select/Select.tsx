'use client';
import React, { useId } from 'react';

import styles from './Select.module.scss';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  /** A line under the select that describes it. */
  hint?: string;
  /**
   * The text of an empty first option, such as "Select...". With none there is no empty option,
   * for a field that always has a value.
   */
  placeholder?: string;
  options: { value: string; label: string }[];
  /** Less padding, for a field in a row of controls. The text keeps its size. */
  compact?: boolean;
}

export default function Select({
  label,
  hint,
  placeholder,
  options,
  compact = false,
  className,
  id,
  'aria-describedby': ariaDescribedBy,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const hintId = `${selectId}-hint`;
  const describedBy = [ariaDescribedBy, hint && hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div
      className={[styles.wrapper, compact && styles.compact, className].filter(Boolean).join(' ')}
    >
      {label && (
        <label className={styles.label} htmlFor={selectId}>
          {label}
        </label>
      )}
      <select id={selectId} className={styles.select} aria-describedby={describedBy} {...props}>
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {hint && (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      )}
    </div>
  );
}
