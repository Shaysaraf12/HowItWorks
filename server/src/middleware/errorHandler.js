import { AppError } from '../utils/AppError.js';

// Express recognises error handlers by their four arguments.
export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error instanceof AppError) {
    return res.status(error.status).json({ error: { message: error.message } });
  }

  // Client errors raised by Express itself, e.g. malformed JSON or a bad URL.
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ error: { message: 'הבקשה אינה תקינה' } });
  }

  console.error(error);
  res.status(500).json({ error: { message: 'אירעה שגיאה בשרת. נסו שוב בעוד רגע.' } });
}
