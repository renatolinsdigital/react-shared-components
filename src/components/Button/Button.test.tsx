import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Button from './Button';

describe('Button', () => {
  it('is a button by default, and keeps the type it is given', () => {
    render(<Button type="submit">Save</Button>);

    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'submit');
  });

  it('is a single link with href, with no button inside it', () => {
    render(<Button href="/contact">Contact</Button>);

    const link = screen.getByRole('link', { name: 'Contact' });
    expect(link).toHaveAttribute('href', '/contact');
    expect(link).not.toHaveAttribute('type');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('passes a link its target and rel', () => {
    render(
      <Button href="https://example.com/cv.pdf" target="_blank" rel="noopener">
        Download
      </Button>,
    );

    const link = screen.getByRole('link', { name: 'Download' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener');
  });

  it("renders through a router's link, which receives href and the button's classes", () => {
    function RouterLink({ href, children, ...props }: React.ComponentProps<'a'>) {
      return (
        <a data-router="true" href={href} {...props}>
          {children}
        </a>
      );
    }
    render(
      <Button as={RouterLink} href="/projects" variant="secondary" className="wide">
        Projects
      </Button>,
    );

    const link = screen.getByRole('link', { name: 'Projects' });
    expect(link).toHaveAttribute('data-router', 'true');
    expect(link).toHaveAttribute('href', '/projects');
    expect(link).toHaveClass('wide');
    expect(link.classList.length).toBeGreaterThan(1);
  });

  it('calls onClick for a button and for a link', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    render(
      <>
        <Button type="button" onClick={handleClick}>
          Save
        </Button>
        <Button href="/contact" onClick={handleClick}>
          Contact
        </Button>
      </>,
    );

    await user.click(screen.getByRole('button', { name: 'Save' }));
    await user.click(screen.getByRole('link', { name: 'Contact' }));

    expect(handleClick).toHaveBeenCalledTimes(2);
  });

  it('cannot be followed or clicked as a disabled link, and says so', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <Button href="/contact" disabled onClick={handleClick}>
        Contact
      </Button>,
    );
    const link = screen.getByRole('link', { name: 'Contact' });

    await user.click(link);
    await user.tab();

    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).not.toHaveAttribute('href');
    expect(link).not.toHaveFocus();
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("runs none of the caller's handlers as a disabled link, and takes no tab stop", async () => {
    const user = userEvent.setup();
    const handlers = {
      onClickCapture: vi.fn(),
      onDoubleClick: vi.fn(),
      onMouseDown: vi.fn(),
      onPointerDown: vi.fn(),
      onKeyDown: vi.fn(),
    };
    render(
      <Button href="/contact" disabled tabIndex={0} aria-label="Contact" {...handlers}>
        Contact
      </Button>,
    );
    const link = screen.getByRole('link', { name: 'Contact' });

    await user.tab();
    expect(link).not.toHaveFocus();
    await user.dblClick(link);
    await user.keyboard('{Enter}');

    expect(link).not.toHaveAttribute('tabindex');
    Object.values(handlers).forEach((handler) => expect(handler).not.toHaveBeenCalled());
  });

  it('stays a disabled button without href', () => {
    render(<Button disabled>Save</Button>);

    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();
  });
});
