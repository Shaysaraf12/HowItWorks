import * as authService from '../services/auth.service.js';
import { AppError } from '../utils/AppError.js';
import { SESSION_COOKIE } from '../utils/sessionCookie.js';

// Loads the user on every request, so role changes apply immediately.
export async function loadUser(req, res, next) {
  const token = req.cookies[SESSION_COOKIE];
  res.locals.user = token ? await authService.getUserByToken(token) : null;
  next();
}

export function requireUser(req, res, next) {
  if (!res.locals.user) throw new AppError(401, 'יש להתחבר כדי להמשיך');
  next();
}

export function requireAdmin(req, res, next) {
  if (!res.locals.user) throw new AppError(401, 'יש להתחבר כדי להמשיך');
  if (res.locals.user.role !== 'admin') throw new AppError(403, 'הפעולה מותרת למנהלי האתר בלבד');
  next();
}
