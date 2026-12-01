import * as authService from '../services/auth.service.js';
import { toPublicUser } from '../services/user.service.js';
import { clearSessionCookie, setSessionCookie } from '../utils/sessionCookie.js';

export async function register(req, res) {
  const { user, token } = await authService.register(res.locals.body);
  setSessionCookie(res, token);
  res.status(201).json({ data: user });
}

export async function login(req, res) {
  const { user, token } = await authService.login(res.locals.body);
  setSessionCookie(res, token);
  res.json({ data: user });
}

export function logout(req, res) {
  clearSessionCookie(res);
  res.json({ data: null });
}

// Being logged out is a normal answer here, not an error.
export function getCurrentUser(req, res) {
  const { user } = res.locals;
  res.json({ data: user ? toPublicUser(user) : null });
}
