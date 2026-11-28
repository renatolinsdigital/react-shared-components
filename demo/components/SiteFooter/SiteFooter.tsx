import { useMemo } from 'react';
import { Container, MATRIX_THEME_CONFIG, MatrixContainer } from 'react-shared-components';
import { AUTHOR, AUTHOR_URL, REPO_URL, VERSION, repoFileUrl } from '../../site';
import { useDemoTheme } from '../../theme';
import BrandMark from '../BrandMark';
import Icon from '../Icon';
import styles from './SiteFooter.module.scss';

const LINKS = [
  { label: 'Source code', href: REPO_URL },
  { label: 'Changelog', href: repoFileUrl('CHANGELOG.md') },
  { label: 'Releasing', href: repoFileUrl('RELEASING.md') },
  { label: 'MIT license', href: repoFileUrl('LICENSE') },
];

export default function SiteFooter() {
  const theme = useDemoTheme();
  const config = useMemo(
    () => ({ ...MATRIX_THEME_CONFIG[theme], columnDensity: 0.4, tickMs: 80 }),
    [theme],
  );

  return (
    <MatrixContainer as="footer" config={config} canvasOpacity={0.7} className={styles.footer}>
      <Container>
        <div className={styles.inner}>
          <div>
            <p className={styles.brand}>
              <BrandMark />
              react-shared-components
              <span className={styles.version}>v{VERSION}</span>
            </p>
            <p className={styles.note}>
              MIT licensed. This page is built from the components it shows.
            </p>
            <p className={styles.credit}>
              Created by{' '}
              <a className={styles.author} href={AUTHOR_URL} target="_blank" rel="noreferrer">
                {AUTHOR}
              </a>
            </p>
          </div>
          <nav aria-label="Project links">
            <ul className={styles.links}>
              {LINKS.map((link) => (
                <li key={link.label}>
                  <a className={styles.link} href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                    <Icon name="arrowUpRight" size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </MatrixContainer>
  );
}
