import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import Card from './Card';

describe('Card', () => {
  it('is a link named by its title and described by its description', () => {
    render(
      <Card
        href="#container"
        eyebrow="Layout"
        icon={<svg />}
        title="Container"
        description="Centres content and caps its width."
      />,
    );

    const link = screen.getByRole('link', { name: 'Container' });
    expect(link).toHaveAttribute('href', '#container');
    expect(link).toHaveAccessibleDescription('Centres content and caps its width.');
    expect(screen.getByText('Layout')).toBeInTheDocument();
  });

  it('can be reached from the keyboard when it is a link', async () => {
    const user = userEvent.setup();
    render(<Card href="#section" title="Section" />);

    await user.tab();
    expect(screen.getByRole('link', { name: 'Section' })).toHaveFocus();
  });

  it('is plain content without an href', () => {
    render(<Card title="Release notes" description="Every change, newest first." />);

    expect(screen.getByText('Release notes')).toBeInTheDocument();
    expect(screen.getByText('Every change, newest first.')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('renders the title as a heading of the level it is given', () => {
    render(<Card title="Markdown" headingLevel={3} />);

    expect(screen.getByRole('heading', { level: 3, name: 'Markdown' })).toBeInTheDocument();
  });

  it('hides the icon from screen readers', () => {
    render(<Card title="Toast" icon={<svg data-testid="bell" />} />);

    expect(screen.getByTestId('bell').parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders through the component it is given, such as a router link', () => {
    function RouterLink({ href, children, ...rest }: { href: string; children: ReactNode }) {
      return (
        <a href={`/app${href}`} data-router-link="" {...rest}>
          {children}
        </a>
      );
    }

    render(<Card as={RouterLink} href="/posts" title="Posts" />);

    const link = screen.getByRole('link', { name: 'Posts' });
    expect(link).toHaveAttribute('href', '/app/posts');
    expect(link).toHaveAttribute('data-router-link');
  });
});
