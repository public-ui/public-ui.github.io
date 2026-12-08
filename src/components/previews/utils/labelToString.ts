import type { LabelWithExpertSlotPropType } from '@public-ui/components/dist/types/schema';

/** Flattens a `_label` for text inputs; segments are concatenated like KoliBri does it. */
const labelToString = (label: LabelWithExpertSlotPropType = ''): string =>
	Array.isArray(label) ? label.map((segment) => segment.text).join('') : label;

export default labelToString;
