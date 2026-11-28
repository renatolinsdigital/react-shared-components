import styles from './BrandMark.module.scss';

/** The demo's neutral mark, four tiles like the favicon: decorative, so hidden from readers. */
export default function BrandMark() {
  return (
    <span className={styles.mark} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}
