'use client';

import React, { useEffect, useId, useRef } from 'react';
import styles from './SideNav.module.scss';

/** The space kept between the current link and the edge of the column that scrolls it. */
const IN_VIEW_MARGIN = 24;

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
   * Scrolls the nearest element around the menu that scrolls on its own, such as a sticky
   * sidebar, so the current link stays in view as `activeHref` changes. It never scrolls the page.
   */
  keepActiveInView?: boolean;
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

/**
 * The nearest element around `node` that scrolls on its own, or null when none does. The page
 * itself does not count: scrolling it would cut short the reader's own scroll, such as the
 * smooth scroll to a section that a menu link starts.
 */
function findScrollingColumn(node: HTMLElement): HTMLElement | null {
  const { body, documentElement } = node.ownerDocument;
  for (let element = node.parentElement; element; element = element.parentElement) {
    if (element === body || element === documentElement) return null;
    const { overflowY } = getComputedStyle(element);
    const scrolls = overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay';
    if (scrolls && element.scrollHeight > element.clientHeight) return element;
  }
  return null;
}

/** Scrolls `column` the least it takes to show `link`, with a margin above or below it. */
function scrollIntoColumn(link: HTMLElement, column: HTMLElement) {
  const linkBounds = link.getBoundingClientRect();
  // Where the link sits in the column's content, measured from the top of its scroll area
  const columnTop = column.getBoundingClientRect().top + column.clientTop;
  const linkTop = linkBounds.top - columnTop + column.scrollTop;
  const linkBottom = linkTop + linkBounds.height;

  if (linkTop - IN_VIEW_MARGIN < column.scrollTop) {
    column.scrollTo({ top: linkTop - IN_VIEW_MARGIN });
  } else if (linkBottom + IN_VIEW_MARGIN > column.scrollTop + column.clientHeight) {
    column.scrollTo({ top: linkBottom + IN_VIEW_MARGIN - column.clientHeight });
  }
}

/** A vertical menu of links, loose or in titled groups, each with an optional icon. */
export default function SideNav({
  label,
  items,
  activeHref,
  ariaCurrent = 'page',
  keepActiveInView = false,
  as: Link = 'a',
  onItemClick,
  className,
}: SideNavProps) {
  const idPrefix = useId();
  const navRef = useRef<HTMLElement>(null);

  // Scrolls the column alone, not with scrollIntoView: that would also scroll the page, and stop
  // a smooth scroll the page is in the middle of.
  useEffect(() => {
    const nav = navRef.current;
    if (!keepActiveInView || !nav) return;

    const activeLink = nav.querySelector<HTMLElement>('[aria-current]');
    const column = findScrollingColumn(nav);
    if (activeLink && column) scrollIntoColumn(activeLink, column);
  }, [activeHref, keepActiveInView]);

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
    <nav
      ref={navRef}
      className={[styles.sideNav, className].filter(Boolean).join(' ')}
      aria-label={label}
    >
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
