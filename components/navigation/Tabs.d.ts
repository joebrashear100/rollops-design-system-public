import * as React from 'react';

export interface TabItem { value: string; label: React.ReactNode; count?: number; icon?: React.ReactNode; }

export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: Array<string | TabItem>;
  value?: string;
  onChange?: (value: string) => void;
}

/**
 * Underline tab bar for switching views within a page (Jobs / Containers /
 * Drivers). Controlled. Items may carry a `count` badge and leading `icon`.
 */
export declare function Tabs(props: TabsProps): React.JSX.Element;
