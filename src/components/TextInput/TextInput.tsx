'use client';
import React, { useId } from 'react';

import styles from './TextInput.module.scss';

export interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  /** A line under the input that describes it, such as what a password needs. */
  hint?: string;
  /** Shown under the input, which it describes; the input is then marked invalid. */
  error?: string;
  /** Less padding, for a field in a row of controls. The text keeps its size. */
  compact?: boolean;
}

export default function TextInput({
  label,
  hint,
  error,
  compact = false,
  className,
  id,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: TextInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  // The hint and the error join any description the caller gave, in the order they are read
  const describedBy =
    [ariaDescribedBy, hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div
      className={[styles.wrapper, compact && styles.compact, error && styles.error, className]
        .filter(Boolean)
        .join(' ')}
    >
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={styles.input}
        aria-describedby={describedBy}
        aria-invalid={error ? true : ariaInvalid}
        {...props}
      />
      {hint && (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      )}
      {error && (
        <span id={errorId} className={styles.errorMessage}>
          {error}
        </span>
      )}
    </div>
  );
}
