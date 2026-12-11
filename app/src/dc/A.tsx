import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { useNavigate } from 'react-router';
import { routeOf } from './runtime';

export const TAB_ROOTS = ['/Main', '/Library', '/Compete', '/Events', '/Clubs', '/Languages'];

/** Anchor that understands mockup hrefs ("Timer.dc.html") and routes in-app. */
export function A({ href = '', onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const navigate = useNavigate();
  const to = routeOf(href);
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    e.preventDefault();
    // Tab roots replace the current entry so Android back doesn't cycle through tabs.
    navigate(to, { replace: TAB_ROOTS.includes(to) && TAB_ROOTS.includes(location.hash.slice(1) || '/Main') });
  };
  return <a href={'#' + to} onClick={go} {...rest} />;
}
