import * as React from 'react';

export interface StatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  pulse?: boolean;
  /** Accessible name describing the status. */
  label?: string;
}

/**
 * Just the colored status dot — for dense table rows, map markers, and legends
 * where a full pill is too heavy. Pass `label` so it is announced.
 */
export declare function StatusDot(props: StatusDotProps): React.JSX.Element;
