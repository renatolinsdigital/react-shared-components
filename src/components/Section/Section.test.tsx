import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Section from './Section';

describe('Section', () => {
  it('is a landmark named by its heading', () => {
    render(
      <Section aria-labelledby="projects-heading">
        <h2 id="projects-heading">Projects</h2>
      </Section>,
    );

    expect(screen.getByRole('region', { name: 'Projects' })).toBeInTheDocument();
  });

  it('can be named without a heading', () => {
    render(<Section aria-label="Latest posts">...</Section>);

    expect(screen.getByRole('region', { name: 'Latest posts' })).toBeInTheDocument();
  });

  it('is no landmark without a name', () => {
    render(<Section>...</Section>);

    expect(screen.queryByRole('region')).not.toBeInTheDocument();
  });
});
