import multer from 'multer';
import { AppError } from '../utils/AppError.js';

const MAX_MEGABYTES = 8;

const parse = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_MEGABYTES * 1024 * 1024, files: 1, fields: 0 },
}).single('image');

export function uploadImage(req, res, next) {
  parse(req, res, (error) => {
    if (!error) return next();
    if (error.code === 'LIMIT_FILE_SIZE') {
      return next(new AppError(400, `התמונה גדולה מדי. אפשר להעלות עד ${MAX_MEGABYTES} מגה-בייט.`));
    }
    next(new AppError(400, 'העלאת התמונה נכשלה. נסו שוב.'));
  });
}
