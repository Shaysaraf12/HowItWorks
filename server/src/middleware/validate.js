import { AppError } from '../utils/AppError.js';

// validate({ body: schema }) puts the parsed, trusted value in res.locals.body.
export function validate(schemas) {
  return (req, res, next) => {
    for (const [source, schema] of Object.entries(schemas)) {
      const result = schema.safeParse(req[source]);
      if (!result.success) {
        const { message, path } = result.error.issues[0];
        throw new AppError(400, path.length > 0 ? message : 'הבקשה אינה תקינה');
      }
      res.locals[source] = result.data;
    }
    next();
  };
}
