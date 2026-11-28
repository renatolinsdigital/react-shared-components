import React from 'react';
import styles from './Text.module.scss';

/** The type roles: each sets a font, and some a size, weight, case and letter spacing. */
export type TextVariant = 'body' | 'display' | 'label' | 'eyebrow' | 'mono';

/** The steps of the type scale, from 0.75rem (`xs`) to 5rem (`5xl`). */
export type TextSize = 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';

export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold';

/** A colour token: `default` is `--color-text`, `secondary` is `--color-text-secondary`, and so on. */
export type TextTone =
  'default' | 'secondary' | 'muted' | 'accent' | 'danger' | 'success' | 'warning' | 'info';

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  /**
   * The element or component to render. Default: 'p'. It sets the meaning (a paragraph, a
   * heading, a span inside other text), not the look: the other props set that.
   */
  as?: React.ElementType;
  /** The type role. Default: 'body'. */
  variant?: TextVariant;
  /**
   * A step of the type scale. Without it, body, display and mono text take the size of the text
   * around them; a label is `sm` and an eyebrow `xs`.
   */
  size?: TextSize;
  /** Without it, the variant's weight: display is semibold, a label medium, an eyebrow regular,
   * and body and mono text take the weight around them. */
  weight?: TextWeight;
  italic?: boolean;
  /** A colour token. Without it, the text takes the colour around it. */
  tone?: TextTone;
  align?: 'start' | 'center' | 'end';
  /**
   * `true` keeps the text to one line and ends it with an ellipsis. A number, 1 or more, clamps
   * it to that many lines. Either needs a block, or a flex or grid item.
   */
  truncate?: boolean | number;
}

/** Text in one of the system's type roles, at a step of its scale, in one of its colours. */
export default function Text({
  as: Root = 'p',
  variant = 'body',
  size,
  weight,
  italic = false,
  tone,
  align,
  truncate,
  className,
  style,
  children,
  ...props
}: TextProps) {
  const lines = typeof truncate === 'number' && truncate >= 1 ? Math.floor(truncate) : undefined;

  const classes = [
    styles.text,
    styles[variant],
    size && styles[`size-${size}`],
    weight && styles[`weight-${weight}`],
    italic && styles.italic,
    tone && styles[`tone-${tone}`],
    align && styles[`align-${align}`],
    truncate === true && styles.truncate,
    lines !== undefined && styles.clamp,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // The clamp reads its line count from a custom property, so any number works without a class
  const rootStyle =
    lines === undefined ? style : ({ ...style, '--text-lines': lines } as React.CSSProperties);

  return (
    <Root className={classes} style={rootStyle} {...props}>
      {children}
    </Root>
  );
}
