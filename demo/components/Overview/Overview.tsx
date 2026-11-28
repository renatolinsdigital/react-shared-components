import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Card, TagFilter } from 'react-shared-components';
import { COMPONENT_COUNT, DEMO_GROUPS, HOOK_COUNT, OVERVIEW_ID } from '../../demos';
import Icon from '../Icon';
import styles from './Overview.module.scss';

const GROUP_TITLES = DEMO_GROUPS.map((demoGroup) => demoGroup.title);

const FACTS = [
  { value: String(COMPONENT_COUNT), label: 'components' },
  { value: '2', label: 'themes, one attribute' },
  { value: String(HOOK_COUNT), label: 'hooks' },
];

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
        groupLabel="Filter the components by group"
      />

      {/* Keyed by the filter, so the cards replay their entrance on every change */}
      <ul key={activeGroup ?? 'all'} className={styles.grid}>
        {cards.map((card, cardIndex) => (
          <li key={card.id} style={{ '--card-index': cardIndex } as CSSProperties}>
            <Card
              href={`#${card.id}`}
              icon={<Icon name={card.group.icon} size={18} />}
              eyebrow={card.group.title}
              title={card.title}
              description={card.summary}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
