'use client';
import React from 'react';

import styles from './Checkbox.module.scss';

export interface CheckboxProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'type' | 'children'
> {
  /** Shown beside the box. It names the checkbox. */
  label: string;
}

export default function Checkbox({ label, className, ...props }: CheckboxProps) {
  return (
    <label className={`${styles.checkbox} ${className || ''}`}>
      <input {...props} type="checkbox" className={styles.input} />
      <span className={styles.tile}>
        <span className={styles.box} aria-hidden="true" />
        {label}
      </span>
    </label>
  );
}
