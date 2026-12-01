import { z } from 'zod';

const email = z
  .string('יש למלא כתובת מייל')
  .trim()
  .toLowerCase()
  .max(254, 'כתובת המייל ארוכה מדי')
  .pipe(z.email('כתובת המייל אינה תקינה'));

export const registerSchema = z.object({
  name: z.string('יש למלא שם').trim().min(1, 'יש למלא שם').max(60, 'השם ארוך מדי'),
  email,
  password: z
    .string('יש למלא סיסמה')
    .min(8, 'הסיסמה צריכה לכלול לפחות 8 תווים')
    // bcrypt ignores everything after 72 bytes.
    .refine((value) => Buffer.byteLength(value) <= 72, 'הסיסמה ארוכה מדי'),
});

export const loginSchema = z.object({
  email,
  password: z.string('יש למלא סיסמה').min(1, 'יש למלא סיסמה').max(200, 'הסיסמה ארוכה מדי'),
});
