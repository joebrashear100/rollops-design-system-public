import * as React from 'react';

/**
 * @startingPoint section="Forms" subtitle="Action button — 5 variants, 3 sizes" viewport="700x180"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual weight. `primary` carries the per-tenant accent. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'subtle' | 'danger';
  /** Control height. `lg` meets the 44px field touch target. */
  size?: 'sm' | 'md' | 'lg';
  /** Icon node rendered before the label (pass a Lucide/SVG node). */
  iconLeft?: React.ReactNode;
  /** Icon node rendered after the label. */
  iconRight?: React.ReactNode;
  /** Swaps the label for a spinner and disables interaction. */
  loading?: boolean;
  /** Stretch to fill the container width. */
  block?: boolean;
  /** Render as an anchor instead of a button. */
  href?: string;
  children?: React.ReactNode;
}

/**
 * Primary action control for RollOps. Use exactly one `primary` button per
 * view region; `secondary` for adjacent actions, `ghost` for low-emphasis,
 * `danger` for destructive confirms.
 */
export declare function Button(props: ButtonProps): React.JSX.Element;
