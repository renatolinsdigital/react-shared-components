import { useEffect, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import { Container, Section, Tag } from 'react-shared-components';
import type { SectionProps } from 'react-shared-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

const CODE = `<Section>
  <Container size="md">On the page background</Container>
</Section>
<Section variant="elevated">
  <Container size="md">On the raised surface</Container>
</Section>
<Section noPadding>
  <Container size="md">Flush with the band's edges</Container>
</Section>`;

interface VerticalPadding {
  top: number;
  bottom: number;
  /** The root font size: how many pixels 1rem is. */
  rem: number;
}

/**
 * The vertical padding of the section inside `frameRef`, as the browser computes it. The observer
 * watches the border box, which grows and shrinks with the padding when the window crosses the
 * breakpoint.
 */
function useVerticalPadding(frameRef: RefObject<HTMLDivElement | null>): VerticalPadding | null {
  const [padding, setPadding] = useState<VerticalPadding | null>(null);

  useEffect(() => {
    const section = frameRef.current?.querySelector('section');
    if (!section) return;
    const observer = new ResizeObserver(() => {
      const style = getComputedStyle(section);
      const top = parseFloat(style.paddingTop);
      const bottom = parseFloat(style.paddingBottom);
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      setPadding((current) =>
        current?.top === top && current.bottom === bottom && current.rem === rem
          ? current
          : { top, bottom, rem },
      );
    });
    observer.observe(section, { box: 'border-box' });
    return () => observer.disconnect();
  }, [frameRef]);

  return padding;
}

/** A hatched strip over one edge's padding, labelled with its size. */
function PaddingMark({ edge, px, rem }: { edge: 'top' | 'bottom'; px: number; rem: number }) {
  return (
    <div
      className={`${demo.paddingMark} ${edge === 'top' ? demo.paddingTop : demo.paddingBottom}`}
      style={{ height: px }}
      aria-hidden="true"
    >
      <span className={demo.paddingLabel}>
        padding {px}px ({Number((px / rem).toFixed(2))}rem)
      </span>
    </div>
  );
}

interface BandProps {
  variant?: SectionProps['variant'];
  noPadding?: boolean;
  /** The props the band is drawn with, as they read in the code. */
  propsLabel: string;
  isDefault?: boolean;
  title: string;
  children: ReactNode;
}

/** One real Section, with its padding measured and drawn over it. */
function Band({ variant, noPadding, propsLabel, isDefault, title, children }: BandProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const padding = useVerticalPadding(frameRef);

  return (
    <div ref={frameRef} className={demo.band}>
      <Section variant={variant} noPadding={noPadding}>
        <Container size="md" className={demo.bandContainer}>
          <div className={demo.bandContent}>
            <div className={demo.row}>
              <code className={demo.propKey}>{propsLabel}</code>
              {isDefault && <Tag label="default" />}
            </div>
            <h4 className={demo.bandTitle}>{title}</h4>
            <p className={demo.bandText}>{children}</p>
          </div>
        </Container>
      </Section>
      {padding && padding.top > 0 && <PaddingMark edge="top" px={padding.top} rem={padding.rem} />}
      {padding && padding.bottom > 0 && (
        <PaddingMark edge="bottom" px={padding.bottom} rem={padding.rem} />
      )}
    </div>
  );
}

export default function SectionDemo(heading: DemoHeading) {
  return (
    <DemoSection
      {...heading}
      description={
        <>
          A full-width page band: a <code>&lt;section&gt;</code> with 4rem of padding above and
          below (5rem from 768px up), on the page background or on a raised one. It has no width cap
          or side padding: a <code>Container</code> inside gives the content those.
        </>
      }
      code={CODE}
    >
      <p className={demo.caption}>
        Three bands stacked as on a page. Hatched: each band&apos;s padding, as the browser computes
        it in this window, so it changes when the window crosses 768px. Dashed: the Container inside
        each band, capped at 768px.
      </p>
      <div className={demo.frame}>
        <Band propsLabel='variant="dark"' isDefault title="Page background">
          The page&apos;s own colour. The name comes from the default palette: in the light theme
          this band is light.
        </Band>
        <Band variant="elevated" propsLabel='variant="elevated"' title="Raised surface">
          A step up from the page, to set a band apart. Alternating the two divides a long page into
          parts.
        </Band>
        <Band noPadding propsLabel="noPadding" title="No vertical padding">
          The content meets the band&apos;s top and bottom edges. For a band right under a hero,
          whose padding already spaces it, or for content that brings its own spacing.
        </Band>
      </div>
    </DemoSection>
  );
}
