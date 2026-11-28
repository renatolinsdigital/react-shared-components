'use client';

import React, { useId } from 'react';
import styles from './SideNav.module.scss';

export interface SideNavItem {
  /** The link's text. */
  label: React.ReactNode;
  href: string;
  /** Shown before the label. Decorative: hidden from screen readers. */
  icon?: React.ReactNode;
}

export interface SideNavGroup {
  /** Shown above the group's links, and names them as a list for screen readers. */
  title: React.ReactNode;
  /** Shown before the title. Decorative: hidden from screen readers. */
  icon?: React.ReactNode;
  items: SideNavItem[];
}

export interface SideNavProps {
  /** Names the navigation landmark for screen readers, such as "Documentation". */
  label: string;
  /** Links and groups of links, in order. A group is any entry with `items`. */
  items: (SideNavItem | SideNavGroup)[];
  /** The `href` of the link to highlight, such as the current path or `'#section'`. */
  activeHref?: string | null;
  /**
   * What the highlighted link's `aria-current` says: `'page'` for links to pages, `'location'`
   * for links to sections of one page.
   */
  ariaCurrent?: 'page' | 'location';
  /**
   * The link element or component. Default: 'a'. Pass a router's link component to navigate
   * without a page load: it receives `href`, `className`, `aria-current`, `onClick` and children.
   */
  as?: React.ElementType;
  /** Called when a link is clicked, before it navigates, such as to close a drawer. */
  onItemClick?: (item: SideNavItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

function isGroup(entry: SideNavItem | SideNavGroup): entry is SideNavGroup {
  return 'items' in entry;
}

/** A vertical menu of links, loose or in titled groups, each with an optional icon. */
export default function SideNav({
  label,
  items,
  activeHref,
  ariaCurrent = 'page',
  as: Link = 'a',
  onItemClick,
  className,
}: SideNavProps) {
  const idPrefix = useId();

  const renderItem = (item: SideNavItem) => {
    const active = item.href === activeHref;
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          className={[styles.link, active && styles.active].filter(Boolean).join(' ')}
          aria-current={active ? ariaCurrent : undefined}
          onClick={
            onItemClick
              ? (event: React.MouseEvent<HTMLAnchorElement>) => onItemClick(item, event)
              : undefined
          }
        >
          {item.icon && (
            <span className={styles.icon} aria-hidden="true">
              {item.icon}
            </span>
          )}
          <span className={styles.label}>{item.label}</span>
        </Link>
      </li>
    );
  };

  return (
    <nav className={[styles.sideNav, className].filter(Boolean).join(' ')} aria-label={label}>
      <ul className={styles.list}>
        {items.map((entry, index) => {
          if (!isGroup(entry)) return renderItem(entry);

          const titleId = `${idPrefix}-group-${index}`;
          return (
            <li key={titleId} className={styles.group}>
              <span id={titleId} className={styles.groupTitle}>
                {entry.icon && (
                  <span className={styles.icon} aria-hidden="true">
                    {entry.icon}
                  </span>
                )}
                {entry.title}
              </span>
              <ul className={styles.list} aria-labelledby={titleId}>
                {entry.items.map(renderItem)}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
