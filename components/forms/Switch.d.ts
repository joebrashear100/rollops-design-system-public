import * as React from 'react';

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: React.ReactNode;
  size?: 'md' | 'lg';
}

/**
 * Binary toggle for settings that apply immediately (no Save). For choosing
 * between labelled options use SegmentedControl instead.
 */
export declare function Switch(props: SwitchProps): React.JSX.Element;
