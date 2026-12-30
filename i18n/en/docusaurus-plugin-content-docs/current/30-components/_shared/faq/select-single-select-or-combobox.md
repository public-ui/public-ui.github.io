**When do I use Select, SingleSelect or Combobox?**  
What matters is whether the value must come from a fixed list or may be entered freely. After that, the choice depends on the length of the list and on whether several options should be selectable.

- [Select](../../select.mdx): for selecting from a manageable, fixed list – also with multiple selection or option groups, e.g. federal state or processing status.
- [SingleSelect](../../single-select.mdx): for exactly one option from an extensive, fixed list that users filter by text input, e.g. nationality.
- [Combobox](../../combobox.mdx): when users may enter a value of their own and the suggestions are only an aid, e.g. job title.

| Criterion                    | Select | SingleSelect | Combobox        |
| ---------------------------- | ------ | ------------ | --------------- |
| Free input as value          | no     | no           | yes             |
| Filtering by text input      | no     | yes          | yes             |
| Multiple selection           | yes    | no           | no              |
| Option groups                | yes    | no           | no              |
| Options with label and value | yes    | yes          | no (texts only) |

Select is based on the browser's native select box; on mobile devices, the operating system's own selection therefore opens. SingleSelect and Combobox display their own list below the input field on all devices.
