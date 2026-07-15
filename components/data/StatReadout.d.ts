import * as React from 'react';

/**
 * @startingPoint section="Data" subtitle="KPI metric readout" viewport="700x150"
 */
export interface StatReadoutProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Overline label (rendered in caps). */
  label?: React.ReactNode;
  value: React.ReactNode;
  /** Mono unit suffix (tons, mi, %). */
  unit?: React.ReactNode;
  /** Change indicator text, e.g. "12%". */
  delta?: React.ReactNode;
  deltaDir?: 'up' | 'down' | 'flat';
  footnote?: React.ReactNode;
  /** Render the value in JetBrains Mono — for live/equipment readouts. */
  mono?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Headline metric. Space Grotesk + tabular figures by default; set `mono` for
 * live equipment-style readouts (weights, fill levels, distances).
 */
export declare function StatReadout(props: StatReadoutProps): React.JSX.Element;
