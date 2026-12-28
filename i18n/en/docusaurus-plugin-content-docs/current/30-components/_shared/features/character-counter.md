Use `_maxLength`, `_maxLengthBehavior` and `_hasCounter` to limit the input length and, at the same time, give users feedback on the characters already entered or still available.

**Properties**

| Property             | Type               | Default  | Description                                                                                          |
| -------------------- | ------------------ | -------- | ---------------------------------------------------------------------------------------------------- |
| `_hasCounter`        | `boolean`          | `false`  | Shows the character counter. Without this property, no counter is displayed.                         |
| `_maxLength`         | `number`           | –        | Maximum number of characters allowed.                                                                |
| `_maxLengthBehavior` | `'hard' \| 'soft'` | `'hard'` | Defines how the limit from `_maxLength` is handled:<br />- **hard**: Sets the native `maxlength` attribute and prevents further input – even without a counter.<br />- **soft**: Allows further input; the counter shows the remaining or excess characters. |

**Output variants of the counter**

| Case | `_hasCounter`        | `_maxLength` | `_maxLengthBehavior` | Visible text                                                                      |
| ---: | -------------------- | ------------ | -------------------- | --------------------------------------------------------------------------------- |
| 1    | *(empty)* or `false` | –            | –                    | – (no counter)                                                                    |
| 2    | `true`               | *(empty)*    | *(empty)* or `hard`  | `n characters`                                                                    |
| 3    | `true`               | 50           | *(empty)* or `hard`  | `n/50 characters`                                                                 |
| 4    | `true`               | 50           | `soft`               | `You have 30 characters remaining.`<br />*(or `You have 5 characters too many.`)* |

**Note:** With `_maxLengthBehavior="soft"`, the native `maxlength` attribute is **not** set. Compliance with the character limit must then be validated at application level. Without `_maxLength`, no counter is displayed with `soft`.
