import type { LabelWithExpertSlotPropType } from '@public-ui/components/dist/types/schema';

/**
 * Flattens a `_label` for text inputs; segments are concatenated like KoliBri does it.
 *
 * Unlike KoliBri's `trimLabel`, the result is not trimmed, so the editor shows the raw value.
 * Writing an edited value back is lossy: the editors store a plain string, so the language
 * segments (`lang`) of a segment array are dropped.
 */
const labelToString = (label: LabelWithExpertSlotPropType = ''): string =>
	Array.isArray(label) ? label.map((segment) => segment.text).join('') : label;

export default labelToString;
