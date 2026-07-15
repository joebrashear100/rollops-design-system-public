import * as React from 'react';

export interface CalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger' | 'accent';
  icon?: React.ReactNode;
  title?: React.ReactNode;
  /** Optional action row (Buttons) rendered under the text. */
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

/**
 * Inline contextual message — a soft tinted surface with a full hairline border
 * (never a bare colored left-stripe). Use for empty states, confirmations, and
 * non-blocking warnings.
 */
export declare function Callout(props: CalloutProps): React.JSX.Element;
