import { useEffect, useState } from 'react';
import { Icon } from 'rl-react-components';
import styles from './CopyButton.module.scss';

interface CopyButtonProps {
  text: string;
  /** What the button copies, for screen readers: "Copy the install command". */
  label: string;
  className?: string;
}

const COPIED_FOR_MS = 1600;

/** Copies `text` to the clipboard and says so for a moment. */
export default function CopyButton({ text, label, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const resetTimer = setTimeout(() => setCopied(false), COPIED_FOR_MS);
    return () => clearTimeout(resetTimer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // The clipboard is blocked (an insecure origin, or a denied permission): the text on the
      // page can still be selected by hand
    }
  };

  return (
    <button
      type="button"
      className={[styles.button, copied && styles.copied, className].filter(Boolean).join(' ')}
      onClick={copy}
      aria-label={label}
    >
      <Icon name={copied ? 'check' : 'copy'} size={14} />
      <span aria-hidden="true">{copied ? 'Copied' : 'Copy'}</span>
      <span role="status" className="visually-hidden">
        {copied ? 'Copied to the clipboard' : ''}
      </span>
    </button>
  );
}
