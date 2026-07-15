import * as React from 'react';

export interface TooltipProps {
  /** Tooltip body (short — a few words). */
  content: React.ReactNode;
  side?: 'top' | 'bottom';
  /** Optional keyboard hint rendered in mono on the right. */
  shortcut?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Dark hover/focus tooltip for icon buttons and truncated values. Keep content
 * to a few words; show keyboard shortcuts via `shortcut`.
 */
export declare function Tooltip(props: TooltipProps): React.JSX.Element;
