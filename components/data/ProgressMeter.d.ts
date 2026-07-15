import * as React from 'react';

export interface ProgressMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  tone?: 'accent' | 'success' | 'warning' | 'danger' | 'info';
  label?: React.ReactNode;
  /** Custom right-aligned value text; defaults to a percentage when showValue. */
  valueText?: React.ReactNode;
  showValue?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Horizontal fill meter for capacity, route completion, and utilization.
 * Color by `tone` to signal headroom (success) vs. nearing-limit (warning/danger).
 */
export declare function ProgressMeter(props: ProgressMeterProps): React.JSX.Element;
