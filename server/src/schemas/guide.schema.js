import { z } from 'zod';
import { isObjectId } from '../utils/isObjectId.js';

const text = (label, max) =>
  z
    .string(`יש למלא ${label}`)
    .trim()
    .min(1, `יש למלא ${label}`)
    .max(max, `${label}: הטקסט ארוך מדי`);

const searchTerm = z.string('החיפוש אינו תקין').max(100, 'החיפוש ארוך מדי').trim().optional();

export const guideQuerySchema = z.object({
  category: searchTerm,
  search: searchTerm,
});

export const updateGuideSchema = z.object({
  category: text('נושא', 50),
  icon: z.enum(['mail', 'send', 'paperclip', 'message', 'printer', 'shield', 'book'], 'הסמל אינו תקין'),
  title: text('כותרת', 100),
  summary: text('תיאור קצר', 200),
  minutes: z
    .int('משך הזמן צריך להיות מספר שלם')
    .min(1, 'משך הזמן צריך להיות דקה לפחות')
    .max(180, 'משך הזמן ארוך מדי'),
  keywords: z.array(text('מילת חיפוש', 50)).max(30, 'יותר מדי מילות חיפוש'),
  needs: z.array(text('פריט להכנה', 200)).max(15, 'יותר מדי פריטים להכנה'),
  steps: z
    .array(
      z.object({
        title: text('כותרת השלב', 100),
        text: text('הסבר השלב', 1500),
        tip: z.string().trim().max(500, 'הטיפ ארוך מדי').optional(),
        image: z
          .object({
            id: z.string().refine(isObjectId, 'התמונה אינה תקינה'),
            alt: text('תיאור התמונה', 200),
          })
          .optional(),
      }),
    )
    .min(1, 'יש להוסיף לפחות שלב אחד')
    .max(30, 'יותר מדי שלבים'),
});

// The slug is part of the URL and of users' progress, so it is fixed at creation.
export const createGuideSchema = updateGuideSchema.extend({
  slug: z
    .string('יש למלא כתובת')
    .max(60, 'הכתובת ארוכה מדי')
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'הכתובת יכולה לכלול אותיות קטנות באנגלית, ספרות ומקפים'),
});
