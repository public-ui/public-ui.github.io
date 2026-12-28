With `_ariaLabelledby`, the table can be labeled accessibly via an external element (e.g. a preceding heading). The `_label` attribute should still be set, as it serves as a fallback if the external reference cannot be resolved.

Desktop screen readers (NVDA, JAWS with Chrome or Firefox) evaluate the label from the external element, whereas VoiceOver and TalkBack do not. If the external element is found, the internal label of the table is omitted.
