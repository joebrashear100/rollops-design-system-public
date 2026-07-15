import * as React from 'react';

/**
 * @startingPoint section="Feedback" subtitle="Status pills — full tone set" viewport="700x150"
 */
export interface StatusPillProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Status family. Conventional mapping:
   * neutral=scheduled/idle · info=en-route/on-site · success=available/done ·
   * warning=watch/due-soon · danger=overdue/alert · accent=brand emphasis.
   */
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  /** Show the leading status dot (default true). */
  dot?: boolean;
  /** Animate the dot — use only for genuinely live/moving states. */
  pulse?: boolean;
  children?: React.ReactNode;
}

/**
 * The RollOps status pill: soft tint + small dot, never a loud solid badge.
 * Use one tone per status; keep the label one or two words.
 */
export declare function StatusPill(props: StatusPillProps): React.JSX.Element;
