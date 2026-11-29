import { useState } from 'react';
import type { CSSProperties } from 'react';
import { SideNav } from 'rl-react-components';
import type { SideNavItem, SideNavProps } from 'rl-react-components';
import DemoSection from '../components/DemoSection';
import type { DemoHeading } from '../components/DemoSection';
import Icon from '../components/Icon';
import demo from './demo.module.scss';

const INTRODUCTION: SideNavItem = {
  label: 'Introduction',
  href: '#docs-introduction',
  icon: <Icon name="book" size={15} />,
};

const ITEMS: SideNavProps['items'] = [
  INTRODUCTION,
  {
    title: 'Guides',
    icon: <Icon name="document" size={13} />,
    items: [
      { label: 'Installing', href: '#docs-installing' },
      { label: 'Theming', href: '#docs-theming' },
      { label: 'Writing labels for screen readers', href: '#docs-labels' },
    ],
  },
  {
    title: 'Reference',
    icon: <Icon name="code" size={13} />,
    items: [
      { label: 'Components', href: '#docs-components' },
      { label: 'Hooks', href: '#docs-hooks' },
    ],
  },
  { label: 'Release notes', href: '#docs-release-notes', icon: <Icon name="bell" size={15} /> },
];

const CODE = `const items = [
  { label: 'Introduction', href: '/docs', icon: <BookIcon /> },
  {
    title: 'Guides',
    icon: <DocumentIcon />,
    items: [
      { label: 'Installing', href: '/docs/installing' },
      { label: 'Theming', href: '/docs/theming' },
    ],
  },
];

// The menu fills its column: the column decides the width, the scrolling and the stickiness.
// keepActiveInView scrolls that column, never the page, to keep the current link shown.
<div className="sidebar">
  <SideNav label="Documentation" items={items} activeHref={pathname} keepActiveInView />
</div>`;

export default function SideNavDemo(heading: DemoHeading) {
  const [active, setActive] = useState<SideNavItem>(INTRODUCTION);
  const [columnWidth, setColumnWidth] = useState(240);

  return (
    <DemoSection
      {...heading}
      description="A vertical menu of links, loose or in titled groups, with an icon wherever one is given. It has no width, position or spacing of its own: it fills whatever holds it. The sidebar of this page is one, and with keepActiveInView it scrolls to keep the current section's link in view."
      code={CODE}
    >
      <div className={demo.stack}>
        <label className={demo.slider}>
          Column width: {columnWidth}px
          <input
            type="range"
            min={160}
            max={320}
            step={8}
            value={columnWidth}
            onChange={(event) => setColumnWidth(Number(event.target.value))}
          />
        </label>
        <div
          className={demo.navDemo}
          style={{ '--nav-column-width': `${columnWidth}px` } as CSSProperties}
        >
          <div className={demo.navColumn}>
            <SideNav
              label="Documentation"
              items={ITEMS}
              activeHref={active.href}
              onItemClick={(item, event) => {
                event.preventDefault();
                setActive(item);
              }}
            />
          </div>
          <div className={`${demo.fakePage} ${demo.navPage}`}>
            <p className={demo.caption}>{active.href}</p>
            <h4>{active.label}</h4>
            <p>Pick a link in the menu: it becomes the current one.</p>
          </div>
        </div>
      </div>
    </DemoSection>
  );
}
