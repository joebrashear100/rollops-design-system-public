import * as React from 'react';

export interface WatchInsightProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Overline label; defaults to "Watch". */
  overline?: string;
  /** Small mono line tying the insight to turn-time / revenue. */
  metric?: React.ReactNode;
  /** The insight sentence; wrap key figures in <b>. */
  children: React.ReactNode;
  ctaLabel?: string;
  onCta?: () => void;
  /** Show the live pulse dot. */
  live?: boolean;
}

/**
 * The ambient "watch" insight — RollOps' quietest AI surface. It observes in the
 * background (overdue containers, idle assets, slipping ETAs) and speaks only
 * when useful, with one optional action. Never alarmist; no red unless truly urgent.
 */
export declare function WatchInsight(props: WatchInsightProps): React.JSX.Element;
