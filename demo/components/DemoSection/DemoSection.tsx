import type { ReactNode } from 'react';
import { Icon } from 'rl-react-components';
import { repoFileUrl } from '../../site';
import CodeBlock from '../CodeBlock';
import styles from './DemoSection.module.scss';

/** What the page's registry gives each demo: where it sits and what it is called. */
export interface DemoHeading {
  id: string;
  title: string;
  /** The page that documents it, as a path in the repo: a README, or a guide in docs/. */
  docPath: string;
  /** The link to that page: "README" or "Guide". */
  docLabel: string;
}

export interface DemoSectionProps extends DemoHeading {
  /** Inline content only: it renders inside a paragraph. */
  description: ReactNode;
  /** The usage snippet shown under the live preview. */
  code: string;
  children: ReactNode;
}

/** One component on the demo page: its name, a live preview and the code that produced it. */
export default function DemoSection({
  id,
  title,
  docPath,
  docLabel,
  description,
  code,
  children,
}: DemoSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <header className={styles.header}>
        <div className={styles.intro}>
          <h3 id={headingId} className={styles.title}>
            {title}
          </h3>
          <p className={styles.description}>{description}</p>
        </div>
        <a
          className={styles.readmeLink}
          href={repoFileUrl(docPath)}
          target="_blank"
          rel="noreferrer"
          aria-label={`${title} ${docLabel}, on GitHub`}
        >
          <Icon name="book" size={14} />
          {docLabel}
          <Icon name="arrowUpRight" size={13} className={styles.external} />
        </a>
      </header>
      <div className={styles.panel}>
        <div className={styles.preview}>{children}</div>
        <CodeBlock code={code} />
      </div>
    </section>
  );
}
