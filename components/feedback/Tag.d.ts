import * as React from 'react';

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Use JetBrains Mono — for container IDs, plate numbers, ticket #s. */
  mono?: boolean;
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  /** When provided, renders a remove (×) affordance. */
  onRemove?: () => void;
  children?: React.ReactNode;
}

/**
 * Neutral chip for labels, active filters, and identifiers. Set `mono` for
 * equipment IDs so they read like part numbers. Not for status — use StatusPill.
 */
export declare function Tag(props: TagProps): React.JSX.Element;
