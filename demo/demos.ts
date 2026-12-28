import type { ComponentType } from 'react';
import type { IconName } from 'rl-react-components';
import type { DemoHeading } from './components/DemoSection';
import AccordionDemo from './sections/AccordionDemo';
import ButtonDemo from './sections/ButtonDemo';
import CardDemo from './sections/CardDemo';
import CheckboxDemo from './sections/CheckboxDemo';
import ContainerDemo from './sections/ContainerDemo';
import IconButtonDemo from './sections/IconButtonDemo';
import IconDemo from './sections/IconDemo';
import LevelChipDemo from './sections/LevelChipDemo';
import MarkdownDemo from './sections/MarkdownDemo';
import MarkdownEditorDemo from './sections/MarkdownEditorDemo';
import MatrixContainerDemo from './sections/MatrixContainerDemo';
import OrbitalDotsDemo from './sections/OrbitalDotsDemo';
import PageHeroDemo from './sections/PageHeroDemo';
import PageTransitionDemo from './sections/PageTransitionDemo';
import PaginationDemo from './sections/PaginationDemo';
import SectionDemo from './sections/SectionDemo';
import SegmentedControlDemo from './sections/SegmentedControlDemo';
import SelectDemo from './sections/SelectDemo';
import ShimmerImageDemo from './sections/ShimmerImageDemo';
import SideNavDemo from './sections/SideNavDemo';
import SliderDemo from './sections/SliderDemo';
import SwitchDemo from './sections/SwitchDemo';
import TabsDemo from './sections/TabsDemo';
import TagDemo from './sections/TagDemo';
import TagFilterDemo from './sections/TagFilterDemo';
import TagGroupDemo from './sections/TagGroupDemo';
import TextAreaDemo from './sections/TextAreaDemo';
import TextDemo from './sections/TextDemo';
import TextInputDemo from './sections/TextInputDemo';
import ToastDemo from './sections/ToastDemo';
import UseDragReorderDemo from './sections/UseDragReorderDemo';
import UseRotatingMessageDemo from './sections/UseRotatingMessageDemo';

export interface DemoEntry extends DemoHeading {
  kind: 'component' | 'hook';
  /** One line for the overview card. */
  summary: string;
  Demo: ComponentType<DemoHeading>;
}

export interface DemoGroup {
  /** The anchor of the group's heading. */
  id: string;
  title: string;
  description: string;
  icon: IconName;
  entries: DemoEntry[];
}

function toAnchorId(name: string): string {
  return name
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/\s+/g, '-')
    .toLowerCase();
}

function componentDemo(
  componentName: string,
  summary: string,
  Demo: ComponentType<DemoHeading>,
): DemoEntry {
  return {
    kind: 'component',
    id: toAnchorId(componentName),
    title: componentName,
    docPath: `src/components/${componentName}/README.md`,
    docLabel: 'README',
    summary,
    Demo,
  };
}

function hookDemo(hookName: string, summary: string, Demo: ComponentType<DemoHeading>): DemoEntry {
  return {
    kind: 'hook',
    id: toAnchorId(hookName),
    title: hookName,
    docPath: 'src/hooks/README.md',
    docLabel: 'README',
    summary,
    Demo,
  };
}

function group(
  title: string,
  description: string,
  icon: IconName,
  entries: DemoEntry[],
): DemoGroup {
  return { id: `group-${toAnchorId(title)}`, title, description, icon, entries };
}

/** Every component and hook in the library, in the order the page and its sidebar show them. */
export const DEMO_GROUPS: DemoGroup[] = [
  group('Foundations', 'Type and icons: the decisions every component draws on.', 'type', [
    componentDemo(
      'Text',
      'Text in the type roles, sizes, weights and tones of the system.',
      TextDemo,
    ),
    componentDemo(
      'Icon',
      'Line icons drawn to the system, in the colour of the text around them.',
      IconDemo,
    ),
  ]),
  group('Layout', 'Page structure: width, vertical rhythm, intros and route fades.', 'layout', [
    componentDemo(
      'Container',
      'Centres content and caps its width at a breakpoint.',
      ContainerDemo,
    ),
    componentDemo('Section', 'A full-width page band with vertical rhythm.', SectionDemo),
    componentDemo('PageHero', 'The intro block of a listing page, with a counter.', PageHeroDemo),
    componentDemo(
      'PageTransition',
      'Fades content in whenever a key, such as the route, changes.',
      PageTransitionDemo,
    ),
  ]),
  group('Navigation', 'Menus of links, tabs within a screen, and the pages of a list.', 'compass', [
    componentDemo('SideNav', 'A vertical menu of links in titled groups, with icons.', SideNavDemo),
    componentDemo('Tabs', "A row of tabs with the selected one's panel under it.", TabsDemo),
    componentDemo(
      'Pagination',
      'Moves through the pages of a list, with a field to go to one by number.',
      PaginationDemo,
    ),
  ]),
  group('Forms', 'Fields tied to their labels, switches, sliders and buttons.', 'input', [
    componentDemo('Button', 'A pill button in four variants and three sizes.', ButtonDemo),
    componentDemo('IconButton', 'A button that shows only an icon, with a name.', IconButtonDemo),
    componentDemo('TextInput', 'A labelled input with an error message.', TextInputDemo),
    componentDemo('TextArea', 'A labelled, vertically resizable text area.', TextAreaDemo),
    componentDemo('Select', 'A labelled native select, placeholder optional.', SelectDemo),
    componentDemo('Checkbox', 'A native checkbox drawn as a selectable tile.', CheckboxDemo),
    componentDemo('Switch', 'Turns one thing on or off, at once.', SwitchDemo),
    componentDemo(
      'SegmentedControl',
      'Picks one of a few options, drawn as one control.',
      SegmentedControlDemo,
    ),
    componentDemo('Slider', 'Picks a number from a range, showing its value.', SliderDemo),
  ]),
  group('Tags', 'Pill labels, toggles, a filter row and chips that show a level.', 'tag', [
    componentDemo('Tag', 'A pill label: plain, a toggle button, or removable.', TagDemo),
    componentDemo(
      'TagFilter',
      'A row of tags that filters a list, with an "All" chip.',
      TagFilterDemo,
    ),
    componentDemo('TagGroup', 'Labelled toggle tags, to pick several or one.', TagGroupDemo),
    componentDemo('LevelChip', 'A name with its level in dots.', LevelChipDemo),
  ]),
  group('Content', 'Cards, Markdown in and out, and images that arrive gracefully.', 'document', [
    componentDemo('Card', 'A titled surface; with href, a link that lifts and glows.', CardDemo),
    componentDemo('Accordion', 'Titles that open and close their content.', AccordionDemo),
    componentDemo('Markdown', 'Renders Markdown safely, with GitHub tables.', MarkdownDemo),
    componentDemo(
      'MarkdownEditor',
      'A Markdown text area with a toolbar and a live preview.',
      MarkdownEditorDemo,
    ),
    componentDemo(
      'ShimmerImage',
      'An image that shimmers while loading, then fades in.',
      ShimmerImageDemo,
    ),
  ]),
  group('Feedback', 'Notifications that stack, count down and step aside.', 'bell', [
    componentDemo('Toast', 'Stacked, timed notifications from useToast().', ToastDemo),
  ]),
  group(
    'Canvas effects',
    'Animated backgrounds on requestAnimationFrame, coloured through props.',
    'sparkle',
    [
      componentDemo(
        'MatrixContainer',
        'Katakana rain behind its children, tunable live.',
        MatrixContainerDemo,
      ),
      componentDemo(
        'OrbitalDots',
        'A drifting particle network behind its children.',
        OrbitalDotsDemo,
      ),
    ],
  ),
  group('Hooks', 'Behaviour without markup, for lists and rotating text.', 'braces', [
    hookDemo(
      'useDragReorder',
      'Drag-and-drop reordering for a list, on HTML5 drag events.',
      UseDragReorderDemo,
    ),
    hookDemo(
      'useRotatingMessage',
      'Cycles through messages on a timer, with a fade.',
      UseRotatingMessageDemo,
    ),
  ]),
];

const ALL_ENTRIES = DEMO_GROUPS.flatMap((demoGroup) => demoGroup.entries);

export const COMPONENT_COUNT = ALL_ENTRIES.filter((entry) => entry.kind === 'component').length;
export const HOOK_COUNT = ALL_ENTRIES.filter((entry) => entry.kind === 'hook').length;

/** The anchor of the overview grid at the top of the docs. */
export const OVERVIEW_ID = 'overview';

/** Every anchor the sidebar tracks, in page order. */
export const SECTION_IDS: readonly string[] = [
  OVERVIEW_ID,
  ...ALL_ENTRIES.map((entry) => entry.id),
];
