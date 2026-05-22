'use client';

import Cookies from 'js-cookie';

const SESSION_COOKIE = 'etk_session';

export function hasClientSession() {
  return Boolean(Cookies.get(SESSION_COOKIE));
}

export function buildLoginRedirect(pathname: string) {
  return `/auth/login?redirect=${encodeURIComponent(pathname || '/')}`;
}
