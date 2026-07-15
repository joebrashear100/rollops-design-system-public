import * as React from 'react';

export interface SmartSuggestProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The recommendation. Wrap the key noun in <b> for accent emphasis. */
  title: React.ReactNode;
  /** Short "why" line (distance, availability, history). */
  reason?: React.ReactNode;
  acceptLabel?: string;
  onAccept?: () => void;
  onDismiss?: () => void;
}

/**
 * One-tap smart-assign suggestion. A quiet accent-tinted row with a single
 * confident action — never a modal. Always show the `reason` so the dispatcher
 * trusts the call, and always allow dismiss.
 */
export declare function SmartSuggest(props: SmartSuggestProps): React.JSX.Element;
