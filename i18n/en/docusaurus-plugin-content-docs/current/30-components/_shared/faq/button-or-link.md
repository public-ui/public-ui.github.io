**When do I use Button, Link, ButtonLink or LinkButton?**  
The choice depends on the function, not on the appearance: if the element leads to another page, view or resource, it is a link; if it triggers an action on the current page, it is a button. You choose the appearance independently of this.

- [Button](../../button.mdx): for actions, e.g. saving, submitting, deleting or opening a dialog. Use the variants to weight several actions against each other.
- [Link](../../link.mdx): for navigation, e.g. to another page, a section, an external website or a download – typically in body text or in lists of links.
- [LinkButton](../../link-button.mdx): for navigation that should stand out as a button, e.g. "Start application" as the entry point to a form or "Back to overview".
- [ButtonLink](../../button-link.mdx): for actions that should look as unobtrusive as a link, e.g. "Show details" in body text or "Edit" in a table row.

In summary:

|                | looks like a button | looks like a link |
| -------------- | ------------------- | ----------------- |
| **Action**     | Button              | ButtonLink        |
| **Navigation** | LinkButton          | Link              |

Screen readers and the keyboard follow the function, not the appearance: only links appear in a screen reader's list of links, and only buttons can also be triggered with `Space`.
