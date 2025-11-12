import morgan from 'morgan';

// HTTP logger middleware (morgan)
export const httpLogger = morgan('dev');

// Simple logger interface for app-level logs
export const logger = {
  info: (...args) => console.log(...args),
  error: (...args) => console.error(...args),
  warn: (...args) => console.warn(...args),
};


