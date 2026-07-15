import * as React from 'react';

export interface LeadDraftCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** One-line lead summary; wrap names/details in <b>. */
  lead?: React.ReactNode;
  /** The AI-drafted reply body (review before sending). */
  draft: React.ReactNode;
  /** Who must review & send. Default "your office". */
  owner?: string;
  /** When the lead arrived, e.g. "2:14 AM". */
  when?: string;
  channel?: 'text' | 'email';
  /** Primary action label. Default "Review & send". */
  sendLabel?: string;
  /** Opens the draft for human review + send (never a silent send). */
  onSend?: () => void;
  onEdit?: () => void;
  onDismiss?: () => void;
}

/**
 * Lead-response assist for after-hours web leads. AI captures the lead and
 * drafts a quote reply; the office person reviews and sends in the morning.
 * The "Held … won't send automatically" line is mandatory — this never
 * auto-texts a customer.
 */
export declare function LeadDraftCard(props: LeadDraftCardProps): React.JSX.Element;
