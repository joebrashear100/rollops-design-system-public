import * as React from 'react';

export interface AiLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Label text. Default "Intelligence". */
  children?: React.ReactNode;
  size?: 'sm' | 'md';
  /** `accent` (default) tints the whole label; `muted` keeps text gray, sparkle accent. */
  tone?: 'accent' | 'muted';
}

/**
 * The RollOps Intelligence marker — a sparkle glyph + tracked-caps label that
 * brands every AI surface (Ask, Watch, Nudge, Lead, Command). Use it instead of
 * a plain eyebrow whenever the feature is AI-driven, so the family is legible.
 */
export declare function AiLabel(props: AiLabelProps): React.JSX.Element;
