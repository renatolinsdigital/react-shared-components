'use client';
import React, { useId, useRef, useState } from 'react';

import IconButton from '../IconButton';
import type { PaginationProps } from './Pagination';
import { parsePage } from './pageMath';
import styles from './Pagination.module.scss';

interface GoToPageProps extends Pick<PaginationProps, 'page' | 'labels'> {
  pageCount: number;
  onGoTo: (page: number) => void;
  onError: PaginationProps['onGoToError'];
}

/**
 * The field that takes the visitor to a page by its number. It holds only what is being typed.
 * It is no <form>, which could not sit inside a form of the app's.
 */
export default function GoToPage({ page, pageCount, labels, onGoTo, onError }: GoToPageProps) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState('');
  const [isRejected, setIsRejected] = useState(false);

  // Once the page changes, by this field or any other way, what was typed is out of date
  const [typedOnPage, setTypedOnPage] = useState(page);
  if (typedOnPage !== page) {
    setTypedOnPage(page);
    setText('');
    setIsRejected(false);
  }

  const submit = () => {
    const target = parsePage(text, pageCount);
    if (target === null) {
      setIsRejected(true);
      onError?.(text.trim(), pageCount);
      // Selected, so the next number typed replaces the wrong one
      inputRef.current?.focus();
      inputRef.current?.select();
      return;
    }
    setText('');
    onGoTo(target);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return;
    // Inside a form of the app's, Enter would also submit that form
    event.preventDefault();
    submit();
  };

  const errorMessage = isRejected ? labels.goToError(pageCount) : '';

  return (
    <div className={styles.goTo}>
      <div className={[styles.field, isRejected && styles.invalid].filter(Boolean).join(' ')}>
        <label className={styles.fieldLabel} htmlFor={inputId}>
          {labels.goTo}
        </label>
        <input
          ref={inputRef}
          id={inputId}
          className={styles.input}
          type="text"
          inputMode="numeric"
          enterKeyHint="go"
          autoComplete="off"
          size={Math.max(3, String(pageCount).length)}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setIsRejected(false);
          }}
          onKeyDown={handleKeyDown}
          aria-invalid={isRejected || undefined}
          aria-describedby={errorMessage ? errorId : undefined}
        />
        <IconButton
          label={labels.goToSubmit}
          onClick={submit}
          icon={
            <svg
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.7}
              strokeLinecap="round"
              strokeLinejoin="round"
              focusable="false"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          }
        />
      </div>
      {errorMessage && (
        <span id={errorId} className={styles.error} role="alert">
          {errorMessage}
        </span>
      )}
    </div>
  );
}
