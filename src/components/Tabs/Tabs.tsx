'use client';

import React, { useId, useState } from 'react';
import styles from './Tabs.module.scss';

export interface TabItem {
  /** Tells the tabs apart, in `activeId` and `onChange`. */
  id: string;
  /** The tab's text. */
  label: React.ReactNode;
  /** Shown before the label. Decorative: hidden from screen readers. */
  icon?: React.ReactNode;
  /** What the tab's panel holds. Only the selected tab's content is rendered. */
  content: React.ReactNode;
}

export interface TabsProps {
  /** Names the row of tabs for screen readers, such as "Curriculum sections". */
  label: string;
  /** The tabs and their panels, in order. */
  items: TabItem[];
  /** The selected tab's id. Give it with `onChange` to keep the selection in the app. */
  activeId?: string;
  /** The tab selected at first when `activeId` is not given. Default: the first. */
  defaultActiveId?: string;
  /** Called with the id of each tab the visitor picks. */
  onChange?: (id: string) => void;
  className?: string;
}

/** A row of tabs, one of them selected, with that tab's panel under the row. */
export default function Tabs({
  label,
  items,
  activeId,
  defaultActiveId,
  onChange,
  className,
}: TabsProps) {
  const baseId = useId();
  const [ownActiveId, setOwnActiveId] = useState(defaultActiveId);
  const wantedId = activeId ?? ownActiveId;
  // An id no item has, such as one just removed, selects the first
  const selectedIndex = Math.max(
    0,
    items.findIndex((item) => item.id === wantedId),
  );

  const tabId = (index: number) => `${baseId}-tab-${index}`;
  const panelId = (index: number) => `${baseId}-panel-${index}`;

  const select = (index: number) => {
    if (index === selectedIndex) return;
    const { id } = items[index];
    setOwnActiveId(id);
    onChange?.(id);
  };

  // The arrows move along the row and wrap around, and the tab they reach is selected at once
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    // With a modifier the keys are the browser's, such as Alt and the left arrow for "back"
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const tabs = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')];
    // From the tab with the focus, which an app that refuses a change leaves unselected
    const from = tabs.indexOf(event.target as HTMLElement);
    if (from < 0) return;
    const to = {
      ArrowRight: (from + 1) % tabs.length,
      ArrowLeft: (from - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (to === undefined) return;

    event.preventDefault();
    tabs[to].focus();
    select(to);
  };

  return (
    <div className={[styles.tabs, className].filter(Boolean).join(' ')}>
      <div className={styles.list} role="tablist" aria-label={label} onKeyDown={handleKeyDown}>
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={tabId(index)}
            className={styles.tab}
            aria-selected={index === selectedIndex}
            aria-controls={panelId(index)}
            // Tab reaches the row once, at the selected tab: the arrows do the rest
            tabIndex={index === selectedIndex ? 0 : -1}
            onClick={() => select(index)}
          >
            {item.icon && (
              <span className={styles.icon} aria-hidden="true">
                {item.icon}
              </span>
            )}
            {item.label}
          </button>
        ))}
      </div>
      {/* Every tab has its panel, so aria-controls always points at an element */}
      {items.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          id={panelId(index)}
          className={styles.panel}
          aria-labelledby={tabId(index)}
          hidden={index !== selectedIndex}
          tabIndex={0}
        >
          {index === selectedIndex && item.content}
        </div>
      ))}
    </div>
  );
}
