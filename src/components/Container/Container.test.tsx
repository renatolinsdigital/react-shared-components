import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Container from './Container';
import styles from './Container.module.scss';

describe('Container', () => {
  it("takes the page's width when it is given no size", () => {
    render(<Container as="article">Post</Container>);

    const container = screen.getByRole('article');
    expect(container).toHaveClass(styles.container, styles.pageWidth);
    expect(container).not.toHaveClass(styles.xl);
  });

  it('caps its width at the breakpoint that size names', () => {
    render(
      <Container as="article" size="md">
        Post
      </Container>,
    );

    const container = screen.getByRole('article');
    expect(container).toHaveClass(styles.container, styles.md);
    expect(container).not.toHaveClass(styles.xl);
  });

  it('adds the given class after its own', () => {
    render(
      <Container as="article" className="page-body">
        Post
      </Container>,
    );

    expect(screen.getByRole('article').className).toBe(
      `${styles.container} ${styles.pageWidth} page-body`,
    );
  });
});
