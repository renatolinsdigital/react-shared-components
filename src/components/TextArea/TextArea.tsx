'use client';
import React, { useId } from 'react';

import styles from './TextArea.module.scss';

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  /** A line under the text area that describes it. */
  hint?: string;
}

export default function TextArea({
  label,
  hint,
  className,
  id,
  'aria-describedby': ariaDescribedBy,
  ...props
}: TextAreaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const hintId = `${textareaId}-hint`;
  const describedBy = [ariaDescribedBy, hint && hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`${styles.wrapper} ${className || ''}`}>
      {label && (
        <label className={styles.label} htmlFor={textareaId}>
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={styles.textarea}
        aria-describedby={describedBy}
        {...props}
      />
      {hint && (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      )}
    </div>
  );
}
