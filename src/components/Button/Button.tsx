'use client';
import React from 'react';

import styles from './Button.module.scss';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  children: React.ReactNode;
  /** Makes it a link that looks like a button, for an action that goes to another place. */
  href?: string;
  target?: string;
  rel?: string;
  /**
   * The element or component to render. Default: 'a' with `href`, else 'button'. Pass a router's
   * link component with `href` to navigate without a page load: it receives `href` and the rest.
   */
  as?: React.ElementType;
}

// React silences the handlers of a disabled button by itself, but not those of a link, so a
// disabled link is given none, and no tab stop
function withoutInteraction(props: object) {
  return Object.fromEntries(
    Object.entries(props).filter(([name]) => !/^on[A-Z]/.test(name) && name !== 'tabIndex'),
  );
}

export default function Button({
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  children,
  className,
  href,
  target,
  rel,
  as,
  type,
  disabled,
  onClick,
  ...props
}: ButtonProps) {
  const isLink = href !== undefined;
  const classes = [
    styles.button,
    styles[variant],
    size !== 'medium' && styles[size],
    fullWidth && styles.fullWidth,
    isLink && styles.link,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // A disabled link goes nowhere: with no href it cannot be followed, focused or clicked
  const isDisabledLink = isLink && Boolean(disabled);
  const Root = isDisabledLink ? 'a' : (as ?? (isLink ? 'a' : 'button'));

  let rootProps: React.AllHTMLAttributes<HTMLElement>;
  if (isDisabledLink) rootProps = { role: 'link', 'aria-disabled': true };
  else if (isLink) rootProps = { href, target, rel };
  else rootProps = { type, disabled };

  return (
    <Root
      className={classes}
      {...(isDisabledLink ? withoutInteraction(props) : { ...props, onClick })}
      {...rootProps}
    >
      <span className={styles.content}>{children}</span>
    </Root>
  );
}
