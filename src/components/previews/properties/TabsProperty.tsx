import type { TabButtonProps } from '@public-ui/components';
import { KolInputNumber, KolInputText, KolButton, KolDrawer, KolCard, KolInputCheckbox, KolSingleSelect } from '@public-ui/react-v19';
import React, { useEffect, useState } from 'react';
import { translate } from '@docusaurus/Translate';
import { PREDEFINED_ICONS } from './IconsProperty';
import { labelToString } from '../utils';

const TOOLTIP_ALIGN_OPTIONS = [
    { label: 'None', value: '' },
    { label: 'Top', value: 'top' },
    { label: 'Right', value: 'right' },
    { label: 'Bottom', value: 'bottom' },
    { label: 'Left', value: 'left' },
];

const MAX_TAB_COUNT = 20;

const createDefaultTab = (index: number): TabButtonProps => {
    return { _label: `Tab ${index + 1}` };
};

const buildTabs = (count: number, seedTabs: TabButtonProps[]): TabButtonProps[] => {
    return Array.from({ length: count }, (_, index) => {
        const seedTab = seedTabs[index];
        return seedTab ? { ...seedTab } : createDefaultTab(index);
    });
};

const TabsProperty = (props: {
    label: string;
    _value?: TabButtonProps[];
    _on?: {
        onInput?: (event: Event, value: unknown) => void;
    };
}) => {
    const [tabCount, setTabCount] = useState(props._value?.length ?? 0);
    const [isEditing, setIsEditing] = useState(false);
    const [tabs, setTabs] = useState<TabButtonProps[]>(props._value ?? []);

    const currentTabs = tabs.slice(0, tabCount);

	useEffect(() => {
		props._on?.onInput?.(new Event('input'), currentTabs);
	}, [tabs, tabCount, props._on]);

    const handleCountChange = (_event: Event, value: unknown) => {
        const count = Math.min(Math.max(Number(value) || 1, 1), MAX_TAB_COUNT);
        setTabCount(count);
        setTabs((prevTabs) => buildTabs(count, prevTabs));
    };

    const handleTabFieldChange = (index: number, field: keyof TabButtonProps, value: unknown) => {
        const newTabs = [...tabs];
        newTabs[index] = { ...newTabs[index], [field]: value };
        setTabs(newTabs);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <KolInputNumber
                _label={props.label}
                _min={1}
                _max={MAX_TAB_COUNT}
                _value={tabCount}
                _on={{ onInput: handleCountChange }}
            />

            {currentTabs.length > 0 && (
                <KolButton
                    _label={translate({ id: 'preview.component.tabs.tabs.edit' })}
                    _variant="secondary"
                    _on={{ onClick: () => setIsEditing(!isEditing) }}
                />
            )}

            <KolDrawer
                _label={translate({ id: 'preview.component.tabs.tabs.edit' })}
                _open={isEditing}
                _align="right"
                _hasCloser
                _on={{ onClose: () => setIsEditing(false) }}
            >
                <div className="flex flex-col gap-4 py-4">
                    {currentTabs.map((tab, index) => (
                        <KolCard key={index} _label={`Tab ${index + 1}`}>
                            <div className="flex flex-col gap-2">
                                <KolInputText
                                    _label="Label"
                                    _value={labelToString(tab._label)}
                                    _on={{
                                        onInput: (_e: Event, value: unknown) => {
                                            handleTabFieldChange(index, '_label', value);
                                        },
                                    }}
                                />
                                <KolSingleSelect
                                    _label="Icon"
                                    _options={PREDEFINED_ICONS}
                                    _value={typeof tab._icons === 'string' ? tab._icons : ''}
                                    _on={{
                                        onInput: (_e: Event, value: unknown) => {
                                            handleTabFieldChange(index, '_icons', value || undefined);
                                        },
                                    }}
                                />
                                <KolSingleSelect
                                    _label="Tooltip Align"
                                    _options={TOOLTIP_ALIGN_OPTIONS}
                                    _value={tab._tooltipAlign ?? ''}
                                    _on={{
                                        onInput: (_e: Event, value: unknown) => {
                                            handleTabFieldChange(index, '_tooltipAlign', value || undefined);
                                        },
                                    }}
                                />
                                <KolInputCheckbox
                                    _label="Disabled"
                                    _checked={tab._disabled ?? false}
                                    _variant="switch"
                                    _on={{
                                        onInput: (_e: Event, checked: unknown) => {
                                            handleTabFieldChange(index, '_disabled', !!checked);
                                        },
                                    }}
                                />
                                <KolInputCheckbox
                                    _label="Hide Label"
                                    _checked={tab._hideLabel ?? false}
                                    _variant="switch"
                                    _on={{
                                        onInput: (_e: Event, checked: unknown) => {
                                            handleTabFieldChange(index, '_hideLabel', !!checked);
                                        },
                                    }}
                                />
                            </div>
                        </KolCard>
                    ))}

                    <KolButton
                        _label={translate({ id: 'preview.component.tabs.tabs.closeedit' })}
                        _variant="primary"
                        _on={{ onClick: () => setIsEditing(false) }}
                    />
                </div>
            </KolDrawer>
        </div>
    );
};

export default TabsProperty;
