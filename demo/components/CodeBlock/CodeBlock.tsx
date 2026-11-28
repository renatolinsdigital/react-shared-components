import { useMemo } from 'react';
import CopyButton from '../CopyButton';
import { tokenize } from './highlight';
import styles from './CodeBlock.module.scss';

interface CodeBlockProps {
  code: string;
  /** The words in the bar above the code. */
  caption?: string;
  className?: string;
}

/** A highlighted TSX snippet with a copy button. */
export default function CodeBlock({ code, caption = 'Usage', className }: CodeBlockProps) {
  const tokens = useMemo(() => tokenize(code), [code]);

  return (
    <figure className={[styles.block, className].filter(Boolean).join(' ')}>
      <figcaption className={styles.bar}>
        <span className={styles.caption}>
          {caption}
          <span className={styles.language}>tsx</span>
        </span>
        <CopyButton text={code} label={`Copy the ${caption.toLowerCase()} code`} />
      </figcaption>
      <pre className={styles.pre}>
        <code>
          {tokens.map((token, tokenIndex) =>
            token.kind === 'plain' ? (
              token.text
            ) : (
              <span key={tokenIndex} className={styles[token.kind]}>
                {token.text}
              </span>
            ),
          )}
        </code>
      </pre>
    </figure>
  );
}
