import * as React from 'react';

export interface DialogProps {
  open: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Action row pinned to the footer (Buttons). */
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
  className?: string;
}

/**
 * Centered modal dialog with backdrop, Escape-to-close, and backdrop-click
 * dismiss. Use for focused confirms and short forms (assign, schedule, edit).
 */
export declare function Dialog(props: DialogProps): React.JSX.Element;
