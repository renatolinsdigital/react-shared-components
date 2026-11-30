'use client';
import React, { useId, useState } from 'react';

import styles from './Accordion.module.scss';

export interface AccordionItem {
  /** Tells the items apart, and names the ones in `defaultOpen`. */
  id: string;
  /** Always shown. Pressing it opens and closes the item, so it holds nothing clickable. */
  title: React.ReactNode;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** The ids of the items that start open. */
  defaultOpen?: string[];
  /** Opening an item closes the one that was open. */
  singleOpen?: boolean;
  /** Renders each title as a heading of this level instead of plain text. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  className?: string;
}

export default function Accordion({
  items,
  defaultOpen = [],
  singleOpen = false,
  headingLevel,
  className,
}: AccordionProps) {
  // The browser closes the others by itself among <details> that share a name
  const groupName = useId();
  // Read once: from then on the page holds which items are open, and a later render must not
  // set it back over what the visitor did
  const [startsOpen] = useState(() => new Set(singleOpen ? defaultOpen.slice(0, 1) : defaultOpen));
  const Title = headingLevel ? (`h${headingLevel}` as const) : 'span';

  return (
    <div className={[styles.accordion, className].filter(Boolean).join(' ')}>
      {items.map((item) => (
        <details
          key={item.id}
          className={styles.item}
          name={singleOpen ? groupName : undefined}
          open={startsOpen.has(item.id)}
          // A visitor can open or close an item of server HTML before React takes over. What they
          // did stays, and is no mistake to report
          suppressHydrationWarning
        >
          <summary className={styles.summary}>
            <Title className={styles.title}>{item.title}</Title>
            <svg
              className={styles.chevron}
              width={18}
              height={18}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.7}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <div className={styles.content}>{item.content}</div>
        </details>
      ))}
    </div>
  );
}
