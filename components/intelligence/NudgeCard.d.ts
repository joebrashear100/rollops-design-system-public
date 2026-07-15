import * as React from 'react';

export interface NudgeCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  /** The nudge sentence; wrap key figures in <b>. */
  children: React.ReactNode;
  /** Small mono tag tying it to turn-time / revenue, e.g. "≈ $1,200 idle". */
  metric?: React.ReactNode;
  /** Action label — phrased as routing to a person. Default "Hand to office". */
  actionLabel?: string;
  /** Who the work routes to. Default "office". */
  owner?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}

/**
 * Ambient missed-revenue / idle-asset nudge. RollOps observes (idle cans,
 * unassigned jobs, quiet customers) and hands the work to a PERSON — it never
 * contacts the customer itself. Always keep the "Routes to …" affordance; this
 * is the human-in-the-loop guarantee, not a place to auto-act.
 */
export declare function NudgeCard(props: NudgeCardProps): React.JSX.Element;
