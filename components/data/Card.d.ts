import * as React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Header action slot (IconButtons, menus). */
  actions?: React.ReactNode;
  /** Footer slot rendered on a sunken bar. */
  footer?: React.ReactNode;
  /** Drop the border and use a soft drop shadow instead. */
  elevated?: boolean;
  /** Hover-lift affordance for clickable cards. */
  interactive?: boolean;
  /** Remove body padding (for tables / full-bleed media). */
  flush?: boolean;
  children?: React.ReactNode;
}

/**
 * The default content container — white surface, hairline border, whisper
 * shadow. Compose panels, list shells, and metric groups from it.
 */
export declare function Card(props: CardProps): React.JSX.Element;
