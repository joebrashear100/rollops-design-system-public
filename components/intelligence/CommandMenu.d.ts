import * as React from 'react';

export interface CommandItem {
  id?: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  /** Mono right-aligned meta (shortcut, distance, id). */
  meta?: React.ReactNode;
  onSelect?: (item: CommandItem) => void;
}
export interface CommandSection { label: string; items: CommandItem[]; }

/**
 * @startingPoint section="Intelligence" subtitle="⌘K natural-language job entry" viewport="700x360"
 */
export interface CommandMenuProps {
  open: boolean;
  onClose?: () => void;
  value?: string;
  onValueChange?: (v: string) => void;
  placeholder?: string;
  /** Optional Create/Ask mode toggle, e.g. [{id:'create',label:'Create'},{id:'ask',label:'Ask'}]. */
  modes?: Array<{ id: string; label: string }>;
  mode?: string;
  onModeChange?: (id: string) => void;
  /** Parsed-interpretation chips shown above results (the AI affordance). */
  aiPreview?: React.ReactNode;
  sections?: CommandSection[];
  /** Footer hint after the ↵ key. */
  footerHint?: string;
  className?: string;
}

/**
 * The RollOps natural-language command palette — open with ⌘K, type a job in
 * plain English ("30yd to 14 Maple tomorrow 8am"), and surface the parsed job
 * via `aiPreview`. The system's primary AI entry point; keep it quiet and fast.
 */
export declare function CommandMenu(props: CommandMenuProps): React.JSX.Element;
