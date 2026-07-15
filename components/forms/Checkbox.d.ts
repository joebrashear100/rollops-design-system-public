import * as React from 'react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
  /** Secondary line below the label. */
  description?: React.ReactNode;
  /** Renders the mixed/dash state. */
  indeterminate?: boolean;
}

/**
 * Checkbox for multi-select rows and settings. Supports an `indeterminate`
 * parent state for "select all" headers.
 */
export declare function Checkbox(props: CheckboxProps): React.JSX.Element;
