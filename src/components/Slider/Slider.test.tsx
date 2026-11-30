import { act, createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Slider from './Slider';

const slider = (name = 'Posts on home') => screen.getByRole('slider', { name });

/** The value printed beside the label, which screen readers skip. */
const shownValue = () => slider().parentElement!.querySelector('[aria-hidden="true"]')!;

const moveTo = (value: number) => fireEvent.change(slider(), { target: { value: String(value) } });

afterEach(() => {
  vi.useRealTimers();
});

describe('Slider', () => {
  it('is a range named by its label, with its ends, its step and its value', () => {
    render(<Slider label="Posts on home" min={1} max={30} defaultValue={6} />);

    expect(slider()).toHaveAttribute('min', '1');
    expect(slider()).toHaveAttribute('max', '30');
    expect(slider()).toHaveAttribute('step', '1');
    expect(slider()).toHaveValue('6');
    expect(shownValue()).toHaveTextContent('6');
  });

  it('follows the thumb in the value beside the label, and reports each change', () => {
    const handleChange = vi.fn();
    render(
      <Slider label="Posts on home" min={1} max={30} defaultValue={6} onChange={handleChange} />,
    );

    moveTo(12);

    expect(shownValue()).toHaveTextContent('12');
    expect(handleChange).toHaveBeenCalledOnce();
  });

  it("shows the app's value, and nothing else, while the app keeps it", () => {
    const { rerender } = render(<Slider label="Posts on home" value={4} onChange={() => {}} />);
    expect(shownValue()).toHaveTextContent('4');

    rerender(<Slider label="Posts on home" value={9} onChange={() => {}} />);

    expect(slider()).toHaveValue('9');
    expect(shownValue()).toHaveTextContent('9');
  });

  it.each([
    ['starts halfway without a value', {}, '50'],
    ['stays within its ends', { min: 1, max: 30, defaultValue: 99 }, '30'],
    ['lands on a step counted from min', { min: 1, max: 10, step: 4, defaultValue: 4 }, '5'],
    ['never passes max to reach a step', { min: 0, max: 10, step: 4, defaultValue: 10 }, '8'],
    ['keeps float steps clean', { min: 0, max: 1, step: 0.1, defaultValue: 0.3 }, '0.3'],
  ])('%s, showing the number the input holds', (_case, props, expected) => {
    render(<Slider label="Posts on home" {...props} />);

    expect(slider()).toHaveValue(expected);
    expect(shownValue()).toHaveTextContent(new RegExp(`^${expected.replace('.', '\\.')}$`));
  });

  it('shows and reads the value in the words the app gives it', () => {
    render(
      <Slider label="Posts on home" defaultValue={3} formatValue={(count) => `${count} posts`} />,
    );

    expect(shownValue()).toHaveTextContent('3 posts');
    expect(slider()).toHaveAttribute('aria-valuetext', '3 posts');

    moveTo(5);

    expect(slider()).toHaveAttribute('aria-valuetext', '5 posts');
  });

  it('goes back to its first value when its form is reset, and shows it', () => {
    vi.useFakeTimers();
    render(
      <form aria-label="Settings">
        <Slider label="Posts on home" min={1} max={30} defaultValue={6} />
      </form>,
    );
    moveTo(20);

    act(() => {
      screen.getByRole<HTMLFormElement>('form', { name: 'Settings' }).reset();
      vi.runAllTimers();
    });

    expect(slider()).toHaveValue('6');
    expect(shownValue()).toHaveTextContent('6');
  });

  it('prints its marks, leaving out any outside its ends, and hides them from screen readers', () => {
    render(<Slider label="Posts on home" min={1} max={30} marks={[1, 10, 30, 99]} />);

    const marks = screen.getByText('10').parentElement!;
    expect(marks).toHaveAttribute('aria-hidden', 'true');
    expect([...marks.children].map((mark) => mark.textContent)).toEqual(['1', '10', '30']);
    expect(screen.getByText('10').style.getPropertyValue('--mark-share')).toBe(String(9 / 29));
  });

  it('describes the slider with its hint, after a description of its own', () => {
    render(
      <>
        <p id="why">Newest first.</p>
        <Slider label="Posts on home" hint="Up to 30." aria-describedby="why" />
      </>,
    );

    expect(slider()).toHaveAccessibleDescription('Newest first. Up to 30.');
  });

  it('keeps its name without a visible label, and can leave the value out', () => {
    render(<Slider label="Volume" hideLabel showValue={false} />);

    expect(slider('Volume')).toBeInTheDocument();
    expect(screen.getByText('Volume').className).toContain('hiddenLabel');
    expect(screen.queryByText('50')).not.toBeInTheDocument();
  });

  it("hands the caller's ref the input", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Slider label="Posts on home" ref={ref} />);

    expect(ref.current).toBe(slider());
  });

  it('renders its value on the server', () => {
    const html = renderToString(<Slider label="Posts on home" defaultValue={7} />);

    expect(html).toContain('value="7"');
    expect(html).toContain('>7</span>');
  });

  it("adds the className of the caller to its own, and keeps the caller's style", () => {
    render(<Slider label="Posts on home" className="wide" style={{ marginTop: 4 }} />);

    expect(slider().parentElement).toHaveClass('wide');
    expect(slider()).toHaveStyle({ marginTop: '4px' });
    expect(slider().style.getPropertyValue('--slider-share')).toBe('0.5');
  });
});
