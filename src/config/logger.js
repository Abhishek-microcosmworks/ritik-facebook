import morgan from 'morgan';
import fs from 'fs';
import path from 'path';
import cron from 'node-cron';

const logDir = path.resolve('logs');
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);

const logFilePath = path.join(logDir, 'errorlog.json');

// === Ensure log file exists ===
if (!fs.existsSync(logFilePath)) {
  fs.writeFileSync(logFilePath, '[]', 'utf-8');
}

// === Reset log if it’s a new day ===
function resetLogIfNewDay() {
  try {
    if (fs.existsSync(logFilePath)) {
      const stats = fs.statSync(logFilePath);
      const lastModified = new Date(stats.mtime);
      const now = new Date();

      const isNewDay =
        lastModified.getFullYear() !== now.getFullYear() ||
        lastModified.getMonth() !== now.getMonth() ||
        lastModified.getDate() !== now.getDate();

      if (isNewDay) {
        fs.writeFileSync(logFilePath, '[]', 'utf-8');
      }
    } else {
      fs.writeFileSync(logFilePath, '[]', 'utf-8');
    }
  } catch (err) {
    console.error('Error checking log file date:', err);
  }
}

// === Write structured error logs ===
function writeErrorLog(errorData) {
  try {
    resetLogIfNewDay();

    const data = fs.readFileSync(logFilePath, 'utf-8');
    const logs = data ? JSON.parse(data) : [];

    logs.push({
      timestamp: new Date().toISOString(),
      ...errorData,
    });

    fs.writeFileSync(logFilePath, JSON.stringify(logs, null, 2));
  } catch (err) {
    console.error('Failed to write error log:', err);
  }
}

// === Cron Job: Reset log file daily at midnight ===
// Runs every day at 00:00 (midnight)
cron.schedule('0 0 * * *', () => {
  try {
    console.log('[CRON] Clearing daily error log...');
    fs.writeFileSync(logFilePath, '[]', 'utf-8');
  } catch (err) {
    console.error('[CRON] Failed to clear log file:', err);
  }
});

// === HTTP logger (for requests) ===
export const httpLogger = morgan('dev');

// === App logger ===
export const logger = {
  info: (...args) => console.log('[INFO]', ...args),
  warn: (...args) => console.warn('[WARN]', ...args),

  error: (error) => {
    console.error('[ERROR]', error);

    if (typeof error === 'object' && error !== null) {
      const { message, status, path } = error;
      writeErrorLog({
        level: 'error',
        message: message || 'Unknown error',
        status: status || 500,
        path: path || null,
      });
    } else {
      writeErrorLog({
        level: 'error',
        message: String(error),
      });
    }
  },
};
