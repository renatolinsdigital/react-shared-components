'use client';
import React, { useId } from 'react';

import styles from './SegmentedControl.module.scss';

export interface SegmentedControlOption {
  value: string;
  label: React.ReactNode;
  /** The label's language where it differs from the page's, as in a language's own name. */
  lang?: string;
}

export interface SegmentedControlProps {
  /** Shown above the options. It names the group. */
  label: string;
  /** Keeps the label for screen readers only. */
  hideLabel?: boolean;
  /** The options, in order. Two to five short ones fit best. */
  options: SegmentedControlOption[];
  /** The picked option's value. Give it with `onChange` to keep the pick in the app. */
  value?: string;
  /** The option picked at first when `value` is not given. */
  defaultValue?: string;
  /** Called with the value of each option the visitor picks. */
  onChange?: (value: string) => void;
  /** The field's name in a form. Without one, the control makes a name of its own. */
  name?: string;
  disabled?: boolean;
  className?: string;
}

/** Picks exactly one of a few options, drawn as the parts of one control. */
export default function SegmentedControl({
  label,
  hideLabel = false,
  options,
  value,
  defaultValue,
  onChange,
  name,
  disabled,
  className,
}: SegmentedControlProps) {
  // Radios are one group by their name, so each control needs its own
  const ownName = useId();

  return (
    <fieldset
      className={[styles.segmentedControl, className].filter(Boolean).join(' ')}
      disabled={disabled}
    >
      <legend className={hideLabel ? styles.hiddenLabel : styles.label}>{label}</legend>
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option.value} className={styles.segment} lang={option.lang}>
            <input
              type="radio"
              className={styles.input}
              name={name ?? ownName}
              value={option.value}
              {...(value === undefined
                ? { defaultChecked: option.value === defaultValue }
                : { checked: option.value === value })}
              onChange={() => onChange?.(option.value)}
            />
            <span className={styles.option}>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
