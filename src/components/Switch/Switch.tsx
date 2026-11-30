'use client';
import React from 'react';

import styles from './Switch.module.scss';

export interface SwitchProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'type' | 'role' | 'children'
> {
  /** Names the switch, and shows beside it. */
  label: string;
  /** Keeps the label for screen readers only, where the page already says what it switches. */
  hideLabel?: boolean;
}

/** Turns one thing on or off, at once. For a choice sent with a form, use a Checkbox. */
export default function Switch({ label, hideLabel = false, className, ...props }: SwitchProps) {
  return (
    <label className={[styles.switch, className].filter(Boolean).join(' ')}>
      <input {...props} type="checkbox" role="switch" className={styles.input} />
      <span className={styles.track} aria-hidden="true" />
      <span className={hideLabel ? styles.hiddenLabel : styles.label}>{label}</span>
    </label>
  );
}
