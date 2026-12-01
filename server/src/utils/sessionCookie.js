import { env } from '../config/env.js';

export const SESSION_COOKIE = 'session';
export const SESSION_DAYS = 7;

// httpOnly keeps the token away from scripts; sameSite blocks cross-site requests.
const options = {
  httpOnly: true,
  sameSite: 'strict',
  secure: env.isProduction,
  path: '/',
};

export function setSessionCookie(res, token) {
  res.cookie(SESSION_COOKIE, token, { ...options, maxAge: SESSION_DAYS * 24 * 60 * 60 * 1000 });
}

export function clearSessionCookie(res) {
  res.clearCookie(SESSION_COOKIE, options);
}
