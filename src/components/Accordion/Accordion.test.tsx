import { act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Accordion from './Accordion';

const QUESTIONS = [
  { id: 'price', title: 'What does it cost?', content: <p>Nothing.</p> },
  { id: 'license', title: 'What is the license?', content: <p>MIT.</p> },
];

/** The <details> that holds the item with this title. */
function itemNamed(title: string) {
  const item = screen.getByText(title).closest('details');
  if (!item) throw new Error(`no item named ${title}`);
  return item;
}

describe('Accordion', () => {
  it('shows every title, with the content hidden until it is opened', () => {
    render(<Accordion items={QUESTIONS} />);

    expect(screen.getByText('What does it cost?')).toBeVisible();
    expect(screen.getByText('What is the license?')).toBeVisible();
    expect(screen.getByText('Nothing.')).not.toBeVisible();
    expect(screen.getByText('MIT.')).not.toBeVisible();
  });

  it('opens an item from a click on its title, and closes it from another', async () => {
    const user = userEvent.setup();
    render(<Accordion items={QUESTIONS} />);

    await user.click(screen.getByText('What does it cost?'));
    expect(screen.getByText('Nothing.')).toBeVisible();

    await user.click(screen.getByText('What does it cost?'));
    expect(screen.getByText('Nothing.')).not.toBeVisible();
  });

  it('starts with the items in defaultOpen open', () => {
    render(<Accordion items={QUESTIONS} defaultOpen={['license']} />);

    expect(itemNamed('What is the license?')).toHaveAttribute('open');
    expect(itemNamed('What does it cost?')).not.toHaveAttribute('open');
  });

  it('reads defaultOpen once: a later one closes nothing the visitor has open', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Accordion items={QUESTIONS} defaultOpen={['license']} />);
    await user.click(screen.getByText('What does it cost?'));

    // Such as a default worked out from state that has since changed
    rerender(<Accordion items={QUESTIONS} defaultOpen={[]} />);

    expect(itemNamed('What does it cost?')).toHaveAttribute('open');
    expect(itemNamed('What is the license?')).toHaveAttribute('open');
  });

  it('lets several items be open, unless singleOpen is set', () => {
    render(<Accordion items={QUESTIONS} />);

    expect(itemNamed('What does it cost?')).not.toHaveAttribute('name');
  });

  it('gives the items of one singleOpen accordion a name of their own to share', () => {
    render(
      <>
        <Accordion singleOpen items={QUESTIONS} />
        <Accordion singleOpen items={[{ id: 'other', title: 'Another list', content: 'Here' }]} />
      </>,
    );

    // The browser keeps one open among <details> with the same name
    const shared = itemNamed('What does it cost?').getAttribute('name');
    expect(shared).toBeTruthy();
    expect(itemNamed('What is the license?')).toHaveAttribute('name', shared);
    expect(itemNamed('Another list').getAttribute('name')).not.toBe(shared);
  });

  it('starts only the first of defaultOpen open with singleOpen, in every browser', () => {
    render(<Accordion singleOpen items={QUESTIONS} defaultOpen={['price', 'license']} />);

    expect(itemNamed('What does it cost?')).toHaveAttribute('open');
    expect(itemNamed('What is the license?')).not.toHaveAttribute('open');
  });

  it('puts the titles in the page outline at headingLevel', () => {
    render(<Accordion headingLevel={3} items={QUESTIONS} />);

    expect(
      screen.getByRole('heading', { level: 3, name: 'What does it cost?' }),
    ).toBeInTheDocument();
  });

  it('makes no heading without headingLevel, and hides the chevrons from screen readers', () => {
    const { container } = render(<Accordion items={QUESTIONS} />);

    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    container.querySelectorAll('svg').forEach((chevron) => {
      expect(chevron).toHaveAttribute('aria-hidden', 'true');
    });
  });

  it('leaves open what the visitor opened in the server HTML before React arrived', async () => {
    const consoleError = vi.spyOn(console, 'error');
    const handleRecoverableError = vi.fn();
    const accordion = <Accordion singleOpen items={QUESTIONS} />;
    const page = document.createElement('div');
    page.innerHTML = renderToString(accordion);
    document.body.append(page);
    const [first] = page.querySelectorAll('details');
    first.open = true;

    const root = await act(async () =>
      hydrateRoot(page, accordion, { onRecoverableError: handleRecoverableError }),
    );

    expect(first).toHaveAttribute('open');
    expect(handleRecoverableError).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    act(() => root.unmount());
    page.remove();
    consoleError.mockRestore();
  });

  it('adds the className of the caller to its own', () => {
    const { container } = render(<Accordion className="faq" items={QUESTIONS} />);

    expect(container.firstElementChild).toHaveClass('faq');
    expect(container.firstElementChild?.classList.length).toBeGreaterThan(1);
  });
});
