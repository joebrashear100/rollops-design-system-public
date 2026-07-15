import * as React from 'react';

export interface AskPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Header label. Default "Ask your data". */
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
  /** Run the query (string passed). You own the data lookup / LLM call. */
  onAsk?: (query: string) => void;
  /** One-tap example queries rendered as chips. */
  examples?: string[];
  placeholder?: string;
  loading?: boolean;
  /** The rendered answer (a StatReadout, list, table…). */
  children?: React.ReactNode;
}

/**
 * Ask-your-data: plain-English questions over the operator's data instead of
 * canned reports. Presentational + controlled — wire `onAsk` to your query
 * layer and render the result as children. Seed `examples` with real questions.
 */
export declare function AskPanel(props: AskPanelProps): React.JSX.Element;
