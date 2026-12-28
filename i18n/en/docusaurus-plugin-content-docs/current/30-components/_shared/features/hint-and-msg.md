Use `_hint` and `_msg` to give users additional guidance on the input and to make validation errors visible directly at the field:

- `_hint`: Supplementary hints on the input (always displayed and associated with the field via `aria-describedby`)
- `_msg`: Error messages or validation hints (displayed **only in combination with `_touched`**)
- `_touched`: Indicates whether users have already interacted with the field, and thus controls whether `_msg` becomes visible
- `_hideMsg`: Suppresses the error message at the field when it is displayed elsewhere

**Note:** `_msg` is only shown once `_touched` is set to `true`. This way, validation errors do not appear on the initial render but only after an interaction with the field. If the message is an error message, the field is additionally marked as invalid via `aria-invalid`.

**Use case for `_hideMsg`:** If a functional unit consists of several input fields within a field set, for example a six-digit confirmation code with a separate field for each digit, a shared error message for the entire group can make more sense than one message per individual field. In this case, suppress the error message at the individual fields with `_hideMsg` and display it once at the field set instead.

**Important:** `_hideMsg` does not just hide the error message visually. The message is neither rendered nor associated with the field via `aria-describedby` – only the `aria-invalid` marking is retained. Therefore, make sure at application level that the shared error message is perceivable for all users, including users of assistive technologies.
