import * as React from 'react';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Full name — drives initials and the deterministic tint. */
  name?: string;
  /** Optional photo URL; falls back to initials. */
  src?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Presence dot. */
  status?: 'available' | 'busy' | 'en_route' | 'off';
}

/**
 * Driver/user avatar. Initials on a soft deterministic tint by default; pass
 * `src` for a photo and `status` for a presence dot.
 */
export declare function Avatar(props: AvatarProps): React.JSX.Element;
