import { useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { TagFilter } from 'react-shared-components';
import { COMPONENT_COUNT, DEMO_GROUPS, HOOK_COUNT, OVERVIEW_ID } from '../../demos';
import Icon from '../Icon';
import styles from './Overview.module.scss';

const GROUP_TITLES = DEMO_GROUPS.map((demoGroup) => demoGroup.title);

const FACTS = [
  { value: String(COMPONENT_COUNT), label: 'components' },
  { value: '2', label: 'themes, one attribute' },
  { value: String(HOOK_COUNT), label: 'hooks' },
];

// Moves the card's glow to the pointer
function followPointer(event: PointerEvent<HTMLUListElement>) {
  const card = (event.target as HTMLElement).closest<HTMLElement>('a');
  if (!card) return;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
  card.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
}

/** A card per component and hook, filtered by group with the library's own TagFilter. */
export default function Overview() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  const cards = DEMO_GROUPS.filter(
    (demoGroup) => activeGroup === null || demoGroup.title === activeGroup,
  ).flatMap((demoGroup) => demoGroup.entries.map((entry) => ({ ...entry, group: demoGroup })));

  return (
    <section id={OVERVIEW_ID} className={styles.overview} aria-labelledby="overview-heading">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Overview</p>
          <h2 id="overview-heading" className={styles.title}>
            Everything in the box
          </h2>
          <p className={styles.lede}>
            Each one runs live further down the page, next to the code that drives it. Switch themes
            from the top bar: every component follows.
          </p>
        </div>
        <dl className={styles.facts}>
          {FACTS.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt className={styles.factLabel}>{fact.label}</dt>
              <dd className={styles.factValue}>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <TagFilter
        tags={GROUP_TITLES}
        activeTag={activeGroup}
        onTagClick={setActiveGroup}
        allLabel="All"
      />

      {/* Keyed by the filter, so the cards replay their entrance on every change */}
      <ul key={activeGroup ?? 'all'} className={styles.grid} onPointerMove={followPointer}>
        {cards.map((card, cardIndex) => (
          <li key={card.id} style={{ '--card-index': cardIndex } as CSSProperties}>
            <a className={styles.card} href={`#${card.id}`}>
              <span className={styles.cardTop}>
                <span className={styles.cardIcon}>
                  <Icon name={card.group.icon} size={18} />
                </span>
                <span className={styles.cardGroup}>{card.group.title}</span>
              </span>
              <span className={styles.cardTitle}>{card.title}</span>
              <span className={styles.cardSummary}>{card.summary}</span>
              <Icon name="arrowRight" size={16} className={styles.cardArrow} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
