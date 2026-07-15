import * as React from 'react';

export interface SelectOption { value: string; label: string; }

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  size?: 'sm' | 'md' | 'lg';
  /** Options as strings or {value,label}; alternatively pass <option> children. */
  options?: Array<string | SelectOption>;
  /** Disabled, hidden first option used as a prompt. */
  placeholder?: string;
}

/**
 * Styled wrapper over the native select — keyboard + mobile friendly, with the
 * DS chevron. Use for short, known option sets (status, truck, size).
 */
export declare function Select(props: SelectProps): React.JSX.Element;
