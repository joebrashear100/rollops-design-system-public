import * as React from 'react';

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger' | 'accent';
  icon?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Optional single action (e.g. Undo button). */
  action?: React.ReactNode;
  onClose?: () => void;
}

/**
 * Transient confirmation/notification. The component is presentational — manage
 * stacking, position, and auto-dismiss in your app shell.
 */
export declare function Toast(props: ToastProps): React.JSX.Element;
