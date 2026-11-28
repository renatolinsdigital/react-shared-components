import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Text from './Text';
import styles from './Text.module.scss';

describe('Text', () => {
  it('is a paragraph of body text by default', () => {
    render(<Text>Twelve case studies, newest first.</Text>);

    const paragraph = screen.getByRole('paragraph');
    expect(paragraph).toHaveTextContent('Twelve case studies, newest first.');
    expect(paragraph.className).toBe(`${styles.text} ${styles.body}`);
  });

  it('renders the element it is given, which sets the meaning and not the look', () => {
    render(
      <Text as="h2" variant="display" size="2xl">
        Projects
      </Text>,
    );

    const heading = screen.getByRole('heading', { level: 2, name: 'Projects' });
    expect(heading).toHaveClass(styles.display, styles['size-2xl']);
  });

  it('takes its weight, style and colour from its props', () => {
    render(
      <Text as="span" weight="bold" italic tone="accent">
        New
      </Text>,
    );

    const text = screen.getByText('New');
    expect(text.tagName).toBe('SPAN');
    expect(text).toHaveClass(styles['weight-bold'], styles.italic, styles['tone-accent']);
  });

  it('leaves size, weight and colour to the text around it when none is given', () => {
    render(<Text as="span">inline</Text>);

    // Only the base and the variant: no size, weight or tone class
    expect(screen.getByText('inline').className).toBe(`${styles.text} ${styles.body}`);
  });

  it('keeps the text to one line with truncate', () => {
    render(<Text truncate>A title too long for its column</Text>);

    const text = screen.getByRole('paragraph');
    expect(text).toHaveClass(styles.truncate);
    expect(text).not.toHaveClass(styles.clamp);
  });

  it('clamps the text to a number of lines, keeping the styles it is given', () => {
    render(
      <Text truncate={2} style={{ maxWidth: '20ch' }}>
        A description that runs on for longer than two lines would allow
      </Text>,
    );

    const text = screen.getByRole('paragraph');
    expect(text).toHaveClass(styles.clamp);
    expect(text.style.getPropertyValue('--text-lines')).toBe('2');
    expect(text.style.maxWidth).toBe('20ch');
  });

  it('ignores a line count under one', () => {
    render(<Text truncate={0}>Short</Text>);

    const text = screen.getByRole('paragraph');
    expect(text).not.toHaveClass(styles.clamp);
    expect(text.style.getPropertyValue('--text-lines')).toBe('');
  });

  it('adds className after its own classes and passes other attributes through', () => {
    render(
      <Text id="intro" lang="pt" className="lead" variant="label">
        Publicado
      </Text>,
    );

    const text = screen.getByText('Publicado');
    expect(text.className).toBe(`${styles.text} ${styles.label} lead`);
    expect(text).toHaveAttribute('id', 'intro');
    expect(text).toHaveAttribute('lang', 'pt');
  });
});
