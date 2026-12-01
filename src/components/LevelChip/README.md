# LevelChip

A small chip with a name and its level in dots: a skill and how well it is known, a route and
how hard it is, a dish and how hot it is. It shows a level and takes no input.

## Usage

```tsx
import { LevelChip } from 'rl-react-components';

<LevelChip label="React" level={5} levelLabel="Level 5 of 5" />

// A list of them, laid out by the app
<ul className="skills">
  {skills.map((skill) => (
    <li key={skill.id}>
      <LevelChip
        label={skill.name}
        level={skill.level}
        levelLabel={`Level ${skill.level} of 5`}
      />
    </li>
  ))}
</ul>
```

## Props

| Prop         | Type     | Default  | Description                                           |
| ------------ | -------- | -------- | ----------------------------------------------------- |
| `label`      | `string` | required | What the level is of.                                 |
| `level`      | `number` | required | How many dots are filled.                             |
| `max`        | `number` | `5`      | How many dots there are.                              |
| `levelLabel` | `string` | required | What screen readers read for the dots, and a tooltip. |
| `className`  | `string` | none     | Added after the internal classes.                     |

Every other `<span>` attribute passes straight through. A level below 0 or above `max` is drawn
as 0 or `max`, and a fraction is rounded down.

## Accessibility

- The dots are one image named by `levelLabel`, so a screen reader reads the label and then the
  level in words. Write it in the page's language, with both numbers: "Level 4 of 5".
- It takes no focus: nothing happens when it is pressed. Under the pointer it lifts a little and
  takes an accent edge, which visitors who ask for reduced motion see without the lift.
- In forced colours, an empty dot is a ring and a filled one is solid. In print too, where the
  dots keep their accent although printing drops backgrounds.
