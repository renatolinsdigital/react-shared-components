'use client';
import React from 'react';

import styles from './IconButton.module.scss';

export interface IconButtonProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label' | 'aria-labelledby' | 'children'
> {
  /** The button's name for screen readers, and its tooltip. */
  label: string;
  /** The icon, such as an `<Icon>`. Decorative: the label names the button. */
  icon: React.ReactNode;
  variant?: 'default' | 'danger';
}

export default function IconButton({
  label,
  icon,
  variant = 'default',
  type = 'button',
  title = label,
  className,
  ...props
}: IconButtonProps) {
  const classes = [styles.iconButton, styles[variant], className].filter(Boolean).join(' ');

  return (
    <button
      {...props}
      type={type}
      className={classes}
      aria-label={label}
      // It would take the name away from the label
      aria-labelledby={undefined}
      title={title}
    >
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
    </button>
  );
}
