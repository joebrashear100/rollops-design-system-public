import * as React from 'react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  /** Field label rendered above the control. */
  label?: string;
  /** Helper text below the control. */
  hint?: string;
  /** Error text below the control; also flips the control to the invalid style. */
  error?: string;
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  /** Static text before the value (e.g. unit). */
  prefix?: React.ReactNode;
  /** Static text after the value. */
  suffix?: React.ReactNode;
  /** Use JetBrains Mono + tabular figures — for IDs, sizes, readouts. */
  mono?: boolean;
  invalid?: boolean;
}

/**
 * Single-line text field. Set `mono` for container IDs / numeric readouts so
 * they align like equipment readouts. Pass `error` to show invalid state.
 */
export declare function Input(props: InputProps): React.JSX.Element;
