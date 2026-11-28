import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ToastProvider, useToast } from './ToastProvider';

const EXIT_ANIMATION_MS = 220;

function ToastButton({ durationMs }: { durationMs?: number }) {
  const { addToast } = useToast();
  return <button onClick={() => addToast('Project saved.', 'success', durationMs)}>Save</button>;
}

function renderWithToasts(durationMs?: number) {
  render(
    <ToastProvider dismissLabel="Dismiss">
      <ToastButton durationMs={durationMs} />
    </ToastProvider>,
  );
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('ToastProvider', () => {
  it('shows a toast and removes it once its time is up', () => {
    renderWithToasts(1000);

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getByText('Project saved.')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1000 + EXIT_ANIMATION_MS));
    expect(screen.queryByText('Project saved.')).not.toBeInTheDocument();
  });

  it('removes a toast early from its close button', () => {
    renderWithToasts(60_000);

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
    act(() => vi.advanceTimersByTime(EXIT_ANIMATION_MS));

    expect(screen.queryByText('Project saved.')).not.toBeInTheDocument();
  });

  it('stacks toasts, each with its own timer', () => {
    renderWithToasts(1000);

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    act(() => vi.advanceTimersByTime(600));
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getAllByText('Project saved.')).toHaveLength(2);

    act(() => vi.advanceTimersByTime(400 + EXIT_ANIMATION_MS));
    expect(screen.getAllByText('Project saved.')).toHaveLength(1);
  });

  it('announces a toast through a live region that is there before it', () => {
    renderWithToasts();

    // A region that arrives with its content is not announced, so it waits empty
    const liveRegion = screen.getByRole('status');
    expect(liveRegion).toBeEmptyDOMElement();
    expect(liveRegion).toHaveAttribute('aria-atomic', 'false');

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(within(liveRegion).getByText('Project saved.')).toBeInTheDocument();
  });

  it('reads the message before the close button, and not the variant icon', () => {
    renderWithToasts();

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    const message = screen.getByText('Project saved.');
    const closeButton = screen.getByRole('button', { name: 'Dismiss' });
    expect(message.compareDocumentPosition(closeButton)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(screen.getByText('✓')).toHaveAttribute('aria-hidden', 'true');
  });

  it('runs the progress bar for the toast duration, from the toast itself', () => {
    renderWithToasts(3000);

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    // Inside the padded content, the bar sat above the bottom edge and short of the sides
    const toast = screen.getByRole('button', { name: 'Dismiss' }).parentElement!;
    const progressBar = toast.querySelector<HTMLElement>('[style*="animation-duration"]');
    expect(progressBar?.parentElement).toBe(toast);
    expect(progressBar?.style.animationDuration).toBe('3000ms');
  });
});
