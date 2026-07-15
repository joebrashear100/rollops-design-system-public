import * as React from 'react';

export interface SegmentedOption { value: string; label?: string; icon?: React.ReactNode; }

export interface SegmentedControlProps {
  options: Array<string | SegmentedOption>;
  /** Currently selected value (controlled). */
  value?: string;
  onChange?: (value: string) => void;
  size?: 'md' | 'lg';
  className?: string;
}

/**
 * Inline single-select for 2–4 short, mutually exclusive options — view modes
 * (List / Map), office vs field, time ranges. Controlled.
 */
export declare function SegmentedControl(props: SegmentedControlProps): React.JSX.Element;
