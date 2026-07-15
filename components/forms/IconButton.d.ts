import * as React from 'react';

export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Visual weight, mirrors Button. */
  variant?: 'ghost' | 'secondary' | 'primary';
  size?: 'sm' | 'md' | 'lg';
  /** Required accessible name (icon-only control). */
  label: string;
  /** Toggle/selected appearance (accent tint). */
  active?: boolean;
  /** A single icon node (Lucide/SVG). */
  children: React.ReactNode;
}

/**
 * Square, icon-only button for toolbars, table row actions, and headers.
 * Always pass `label` — it becomes the accessible name.
 */
export declare function IconButton(props: IconButtonProps): React.JSX.Element;
