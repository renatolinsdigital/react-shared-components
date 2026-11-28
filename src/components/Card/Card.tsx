'use client';

import React, { useId } from 'react';
import styles from './Card.module.scss';

export interface CardProps {
  title: React.ReactNode;
  /** A line or two under the title. */
  description?: React.ReactNode;
  /** Shown in an accent tile at the top. Decorative: the tile is hidden from screen readers. */
  icon?: React.ReactNode;
  /** A short label at the top, such as a category. */
  eyebrow?: React.ReactNode;
  /** Makes the whole card a link, with a hover lift, a glow that follows the pointer and an arrow. */
  href?: string;
  target?: string;
  rel?: string;
  /** Renders the title as a heading of this level instead of plain text. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /**
   * The element or component to render. Default: 'a' with `href`, else 'div'. Pass a router's
   * link component to navigate without a page load: it receives `href` and the rest.
   */
  as?: React.ElementType;
  /** Content under the description. Nothing interactive in a link card: links cannot nest. */
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
}

// Moves the glow to the pointer
function followPointer(event: React.PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
  card.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
}

/** A surface with an optional icon and eyebrow, a title and a description; a link with `href`. */
export default function Card({
  title,
  description,
  icon,
  eyebrow,
  href,
  target,
  rel,
  headingLevel,
  as,
  children,
  className,
  style,
  id,
}: CardProps) {
  const titleId = useId();
  const descriptionId = useId();
  const isLink = href !== undefined;
  const Root = as ?? (isLink ? 'a' : 'div');
  const Title = headingLevel ? (`h${headingLevel}` as const) : 'span';

  const classes = [styles.card, isLink && styles.link, className].filter(Boolean).join(' ');

  // A link is named by its title alone, and described by its description, rather than read out
  // as one run of everything inside it
  const linkProps = isLink
    ? {
        href,
        target,
        rel,
        onPointerMove: followPointer,
        'aria-labelledby': titleId,
        'aria-describedby': description ? descriptionId : undefined,
      }
    : {};

  return (
    <Root className={classes} style={style} id={id} {...linkProps}>
      {(icon || eyebrow) && (
        <span className={styles.top}>
          {icon && (
            <span className={styles.icon} aria-hidden="true">
              {icon}
            </span>
          )}
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
        </span>
      )}
      <Title id={titleId} className={styles.title}>
        {title}
      </Title>
      {description && (
        <span id={descriptionId} className={styles.description}>
          {description}
        </span>
      )}
      {children}
      {isLink && (
        <svg
          className={styles.arrow}
          width={16}
          height={16}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )}
    </Root>
  );
}
