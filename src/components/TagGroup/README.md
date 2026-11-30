# TagGroup

A labelled row of toggle tags, to pick several of a set, or one.

## Usage

```tsx
import { TagGroup } from 'rl-react-components';

<TagGroup label="Skills" options={skills} selected={skillIds} onChange={setSkillIds} />

<TagGroup
  selection="single"
  label="Category"
  options={categories}
  selected={categoryId}
  onChange={setCategoryId}
/>
```

An option is `{ value, label }`, as `Select` takes them. The group keeps no state: the caller
holds what is selected.

## Props

| Prop        | Type                                                   | Default      | Description                                   |
| ----------- | ------------------------------------------------------ | ------------ | --------------------------------------------- |
| `label`     | `string`                                               | required     | Shown above the tags. Names the group.        |
| `options`   | `{ value: string; label: string }[]`                   | required     | The tags, in order.                           |
| `selection` | `'multiple' \| 'single'`                               | `'multiple'` | How many can be picked.                       |
| `selected`  | `string[]`, or `string \| null` with `single`          | required     | The picked values.                            |
| `onChange`  | `(selected) => void`, with the same type as `selected` | required     | Gets the new selection when a tag is pressed. |
| `className` | `string`                                               | none         | Added to the outer `fieldset`.                |

- With several, a newly picked value goes to the end of `selected`.
- With `single`, pressing the picked tag again gives `null`.

## Choosing between this and others

- To filter a list by one tag, with an "All" chip, use [`TagFilter`](../TagFilter/README.md).
- For longer options a visitor picks from, such as services on a form, use
  [`Checkbox`](../Checkbox/README.md).

## Accessibility

- The group is a `fieldset` named by its `legend`, so a screen reader announces the label with
  the tags.
- Each tag is a [`Tag`](../Tag/README.md): a `<button>` that reports `aria-pressed`, reached with
  Tab and pressed with Enter or Space. None of them submits a form.
