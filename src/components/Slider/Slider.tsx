'use client';
import React, { useEffect, useId, useImperativeHandle, useRef, useState } from 'react';

import styles from './Slider.module.scss';

export interface SliderProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'defaultValue' | 'min' | 'max' | 'step' | 'children'
> {
  /** Names the slider, and shows above it. */
  label: string;
  /** Keeps the label for screen readers only. */
  hideLabel?: boolean;
  /** The picked number. Give it with `onChange` to keep it in the app. */
  value?: number;
  /** The number picked at first when `value` is not given. Default: halfway. */
  defaultValue?: number;
  /** Default: 0. */
  min?: number;
  /** Default: 100. */
  max?: number;
  /** The distance between the numbers that can be picked, from `min`. Default: 1. */
  step?: number;
  /** Writes a value as text, such as "12 posts": shown, and read by screen readers. */
  formatValue?: (value: number) => string;
  /** Shows the value beside the label. Default: true. */
  showValue?: boolean;
  /** Numbers printed under the track, each where the thumb sits when it is picked. */
  marks?: number[];
  /** A line under the slider that describes it. */
  hint?: string;
  ref?: React.Ref<HTMLInputElement>;
}

/** The value a range input holds when given this one: within its ends and on a step. */
function asTheInputHolds(value: number, min: number, max: number, step: number): number {
  const clamped = Math.min(Math.max(value, min), Math.max(min, max));
  if (!(step > 0)) return clamped;
  let onStep = min + Math.round((clamped - min) / step) * step;
  if (onStep > max) onStep -= step;
  // Cuts the dust of floating point maths, such as 0.30000000000000004
  return Number(onStep.toFixed(10));
}

/** Picks a number from a range, by dragging a thumb or with the arrow keys. */
export default function Slider({
  label,
  hideLabel = false,
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  formatValue,
  showValue = true,
  marks,
  hint,
  className,
  id,
  style,
  onChange,
  ref,
  'aria-describedby': ariaDescribedBy,
  'aria-valuetext': ariaValueText,
  ...props
}: SliderProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!, []);

  // Read once: it is also where a form reset puts the thumb back, so it must not follow the thumb
  const [initialValue] = useState(() =>
    asTheInputHolds(defaultValue ?? min + (max - min) / 2, min, max, step),
  );
  const [ownValue, setOwnValue] = useState(initialValue);
  const shownValue = asTheInputHolds(value ?? ownValue, min, max, step);
  const share = max > min ? (shownValue - min) / (max - min) : 0;

  // Resetting its form puts the thumb back without a change event
  useEffect(() => {
    const input = inputRef.current;
    const form = input?.form;
    if (!input || !form) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    // The browser moves the thumb after the event, so the value is read a moment later
    const handleReset = () => {
      timer = setTimeout(() => setOwnValue(Number(input.value)));
    };
    form.addEventListener('reset', handleReset);
    return () => {
      clearTimeout(timer);
      form.removeEventListener('reset', handleReset);
    };
  }, []);

  return (
    <div className={[styles.slider, className].filter(Boolean).join(' ')}>
      <div className={styles.header}>
        <label className={hideLabel ? styles.hiddenLabel : styles.label} htmlFor={inputId}>
          {label}
        </label>
        {/* The slider says its own value, so this copy is not read as well */}
        {showValue && (
          <span className={styles.value} aria-hidden="true">
            {formatValue ? formatValue(shownValue) : shownValue}
          </span>
        )}
      </div>
      <input
        {...props}
        ref={inputRef}
        id={inputId}
        type="range"
        className={styles.input}
        min={min}
        max={max}
        step={step}
        {...(value === undefined ? { defaultValue: initialValue } : { value })}
        onChange={(event) => {
          setOwnValue(Number(event.target.value));
          onChange?.(event);
        }}
        aria-valuetext={ariaValueText ?? formatValue?.(shownValue)}
        aria-describedby={[ariaDescribedBy, hint && hintId].filter(Boolean).join(' ') || undefined}
        style={{ ...style, '--slider-share': share } as React.CSSProperties}
      />
      {marks && (
        <div className={styles.marks} aria-hidden="true">
          {marks
            .filter((mark) => mark >= min && mark <= max)
            .map((mark) => (
              <span
                key={mark}
                className={styles.mark}
                style={
                  {
                    '--mark-share': max > min ? (mark - min) / (max - min) : 0,
                  } as React.CSSProperties
                }
              >
                {mark}
              </span>
            ))}
        </div>
      )}
      {hint && (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      )}
    </div>
  );
}
