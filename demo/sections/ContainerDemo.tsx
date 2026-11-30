import { useEffect, useRef } from 'react';
import { Container, Tag } from 'rl-react-components';
import type { ContainerProps } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import demo from './demo.module.scss';

type ContainerSize = NonNullable<ContainerProps['size']>;

interface SizeEntry {
  size: ContainerSize;
  name: string;
  width: number;
  description: string;
}

const SIZES: SizeEntry[] = [
  {
    size: 'sm',
    name: 'Small',
    width: 640,
    description: 'Small mobile devices and larger phones.',
  },
  { size: 'md', name: 'Medium', width: 768, description: 'Tablets and compact layouts.' },
  { size: 'lg', name: 'Large', width: 1024, description: 'Laptops and small desktop screens.' },
  { size: 'xl', name: 'Extra Large', width: 1280, description: 'Standard desktop screens.' },
  {
    size: 'xxl',
    name: 'Ultra Wide',
    width: 1600,
    description: 'Large desktop monitors and wide-screen layouts.',
  },
];

const DEFAULT_SIZE: ContainerSize = 'xl';

/** The width of the screen each container is drawn in, before it is scaled to fit the panel. */
const SCREEN_WIDTH = 1920;

const CODE = `<Container>The page width: 1280px, or the app's --container-max-width</Container>
<Container size="sm">Up to 640px wide</Container>
<Container size="md">Up to 768px wide</Container>
<Container size="lg">Up to 1024px wide</Container>
<Container size="xxl">Up to 1600px wide</Container>
<Container as="article" size="md">Renders an <article></Container>

/* In the app's CSS: widens every Container with no size, PageHero's too */
:root { --container-max-width: 1400px; }`;

export default function ContainerDemo(heading: DemoHeading) {
  const listRef = useRef<HTMLUListElement>(null);

  // Every row draws a 1920px screen at the panel's width. The scale goes straight onto the list as
  // a custom property, so a resize restyles the drawings without a render.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(() => {
      list.style.setProperty('--scale', String(list.clientWidth / SCREEN_WIDTH));
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <DemoSection
      {...heading}
      description={
        <>
          Centres content and caps its width. <code>size</code> picks one of five breakpoints; with
          none it is the app's page width, <code>--container-max-width</code>, which is the{' '}
          <code>xl</code> width until the app sets it. <code>as</code> picks the element.
        </>
      }
      code={CODE}
    >
      <p className={demo.caption}>
        Each bar is a real Container on a {SCREEN_WIDTH}px screen, drawn to scale. Its lighter ends
        are the 2rem side padding.
      </p>
      <ul ref={listRef} className={demo.sizeList}>
        {SIZES.map(({ size, name, width, description }) => (
          <li key={size}>
            <div className={demo.sizeHeader}>
              <code className={demo.propKey}>{size}</code>
              <span className={demo.sizeName}>{name}</span>
              {size === DEFAULT_SIZE && <Tag label="unset page width" />}
              <span className={demo.sizeWidth}>{width}px</span>
            </div>
            <p className={demo.sizeDescription}>{description}</p>
            <div className={demo.screen} aria-hidden="true">
              <div className={demo.screenStage} style={{ width: SCREEN_WIDTH }}>
                <Container size={size} className={demo.sizeBar}>
                  <div className={demo.sizeContent} />
                </Container>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </DemoSection>
  );
}
