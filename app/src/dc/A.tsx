import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { useNavigate } from 'react-router';
import { routeOf } from './runtime';

/** Short pause between a tap and the navigation it triggers. */
const NAV_DELAY_MS = 140;

export const TAB_ROOTS = ['/Main', '/Library', '/Compete', '/Clubs', '/Languages'];

/** Anchor that understands mockup hrefs ("Timer.dc.html") and routes in-app. */
export function A({ href = '', onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const navigate = useNavigate();
  const to = routeOf(href);
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    e.preventDefault();
    // Wait a beat so the pressed state is visible before the screen changes.
    setTimeout(() => {
      // Tab roots replace the current entry so Android back doesn't cycle through tabs.
      navigate(to, { replace: TAB_ROOTS.includes(to) && TAB_ROOTS.includes(location.hash.slice(1) || '/Main') });
    }, NAV_DELAY_MS);
  };
  return <a href={'#' + to} onClick={go} {...rest} />;
}
