**Note:** When the list is open, `Home` and `End` do not move the text cursor, even in the input field, but set the focus to the first or last entry. When the list is closed, they move the text cursor in the input field as usual.

**Focus model**

The component is based on the WAI-ARIA Authoring Practices pattern **"Editable Combobox with List Autocomplete"**, but deviates from it in its focus model: during navigation within the list (arrow keys, Home/End, page keys), the keyboard focus is moved to the currently active entry. In the WAI-ARIA APG pattern, by contrast, the focus remains in the input field during the entire interaction.

This focus model has the following effects:

- No further search text can be entered while navigating within the list.
- Typing a letter or digit while an entry has focus moves the focus to the first entry whose label begins with the typed character.
- After the list is closed or a selection is made, the focus is set to the input field.
- When the focus leaves the component, the list is closed.
