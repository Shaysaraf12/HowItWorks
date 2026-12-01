import { AppError } from '../utils/AppError.js';

export function notFound() {
  throw new AppError(404, 'הכתובת המבוקשת לא נמצאה');
}
