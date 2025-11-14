import { AppError } from '../errors/index.js';

export function validate(schema, data) {
  const result = schema.safeParse(data);
  if (!result.success) {
    const formatted = result.error.flatten();
    throw new AppError('Validation failed', 400, formatted);
  }
  return result.data;
}


