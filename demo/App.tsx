import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { Container, SideNav, ToastProvider } from 'react-shared-components';
import type { SideNavProps } from 'react-shared-components';
import BrandMark from './components/BrandMark';
import Hero from './components/Hero';
import Icon from './components/Icon';
import Overview from './components/Overview';
import SiteFooter from './components/SiteFooter';
import { DEMO_GROUPS, OVERVIEW_ID, SECTION_IDS } from './demos';
import { useActiveSection } from './hooks/useActiveSection';
import { REPO_URL, VERSION } from './site';
import { ThemeContext, readInitialTheme, storeTheme } from './theme';
import type { Theme } from './theme';
import styles from './App.module.scss';

const REVEAL_MS = 600;

/** The sidebar: the overview, then a group per demo group, in page order. */
const NAV_ITEMS: SideNavProps['items'] = [
  { label: 'Overview', href: `#${OVERVIEW_ID}` },
  ...DEMO_GROUPS.map((demoGroup) => ({
    title: demoGroup.title,
    icon: <Icon name={demoGroup.icon} size={13} />,
    items: demoGroup.entries.map((entry) => ({ label: entry.title, href: `#${entry.id}` })),
  })),
];

/**
 * Applies a mode. Where the browser has view transitions, the new mode grows as a circle from
 * the button that asked for it; elsewhere, and for visitors who ask for reduced motion, it swaps.
 */
function switchTheme(next: Theme, setTheme: (theme: Theme) => void, origin: HTMLElement) {
  const apply = () => {
    document.documentElement.dataset.theme = next;
    flushSync(() => setTheme(next));
  };
  storeTheme(next);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('startViewTransition' in document) || reduceMotion) {
    apply();
    return;
  }

  const bounds = origin.getBoundingClientRect();
  const x = bounds.left + bounds.width / 2;
  const y = bounds.top + bounds.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  document
    .startViewTransition(apply)
    .ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: REVEAL_MS,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    })
    .catch(() => {
      // The transition was skipped: the mode has still been applied
    });
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
  const activeId = useActiveSection(SECTION_IDS);
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Keeps the highlighted link inside the sidebar's own scroll area. It scrolls the sidebar alone:
  // scrollIntoView would also stop the page's smooth scroll to the section. The link's place is
  // measured from the sidebar's top, whatever the menu's markup between the two.
  useEffect(() => {
    const sidebar = sidebarRef.current;
    const activeLink = sidebar?.querySelector<HTMLElement>('[aria-current]');
    if (!sidebar || !activeLink) return;

    const margin = 24;
    const linkBounds = activeLink.getBoundingClientRect();
    const linkTop = linkBounds.top - sidebar.getBoundingClientRect().top + sidebar.scrollTop;
    const linkBottom = linkTop + linkBounds.height;
    if (linkTop - margin < sidebar.scrollTop) {
      sidebar.scrollTo({ top: linkTop - margin });
    } else if (linkBottom + margin > sidebar.scrollTop + sidebar.clientHeight) {
      sidebar.scrollTo({ top: linkBottom + margin - sidebar.clientHeight });
    }
  }, [activeId]);

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) =>
    switchTheme(nextTheme, setTheme, event.currentTarget);

  return (
    <ThemeContext value={theme}>
      <ToastProvider dismissLabel="Dismiss notification">
        <a className={styles.skipLink} href={`#${OVERVIEW_ID}`}>
          Skip to the components
        </a>

        <header className={styles.topBar}>
          <a href="#top" className={styles.brand}>
            <BrandMark />
            <span className={styles.brandName}>react-shared-components</span>
            <span className={styles.brandVersion}>v{VERSION}</span>
          </a>
          <nav className={styles.topNav} aria-label="Site">
            <a className={styles.topLink} href={`#${OVERVIEW_ID}`}>
              Components
            </a>
            <a className={styles.topLink} href={REPO_URL} target="_blank" rel="noreferrer">
              GitHub
              <Icon name="arrowUpRight" size={13} />
            </a>
            <button
              type="button"
              className={styles.themeToggle}
              onClick={toggleTheme}
              aria-label={`Switch to ${nextTheme} mode`}
              title={`Switch to ${nextTheme} mode`}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
            </button>
          </nav>
        </header>

        <main>
          <Hero />

          <div className={styles.layout}>
            <div ref={sidebarRef} className={styles.sidebar}>
              <SideNav
                label="Components and hooks"
                items={NAV_ITEMS}
                activeHref={activeId ? `#${activeId}` : null}
                ariaCurrent="location"
              />
            </div>

            <div className={styles.content}>
              <Container>
                <Overview />
                {DEMO_GROUPS.map((demoGroup, groupIndex) => (
                  <div key={demoGroup.id} className={styles.group}>
                    <header id={demoGroup.id} className={styles.groupHeader}>
                      <span className={styles.groupIndex} aria-hidden="true">
                        {String(groupIndex + 1).padStart(2, '0')}
                      </span>
                      <span className={styles.groupIcon}>
                        <Icon name={demoGroup.icon} size={20} />
                      </span>
                      <div>
                        <h2 className={styles.groupTitle}>{demoGroup.title}</h2>
                        <p className={styles.groupDescription}>{demoGroup.description}</p>
                      </div>
                    </header>
                    {demoGroup.entries.map(({ Demo, id, title, docPath, docLabel }) => (
                      <Demo key={id} id={id} title={title} docPath={docPath} docLabel={docLabel} />
                    ))}
                  </div>
                ))}
              </Container>
            </div>
          </div>
        </main>

        <SiteFooter />
      </ToastProvider>
    </ThemeContext>
  );
}
