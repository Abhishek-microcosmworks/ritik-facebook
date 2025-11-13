import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';
import routes from './src/routes/index.route.js';
import { connectDB, onDBEvents } from './src/config/db.js';
import { httpLogger, logger } from './src/config/logger.js';
import { AppError } from './src/lib/errors/index.js';

dotenv.config();

const app = express();
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true,
}));
app.use(httpLogger);
app.use(bodyParser.json({ limit: '1mb' }));
app.use(bodyParser.urlencoded({ extended: true }));

const PORT = process.env.PORT || 4000;

onDBEvents();
connectDB().catch((err) => {
  logger.error('MongoDB connection error:', err);
  process.exit(1);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api', routes);
app.use('/uploads', express.static('uploads'));


app.use((req, res) => {
  res.status(404).json({ message: 'Not Found' });
});

app.use((err, req, res, next) => {
  logger.error({
    message: err.message,
    status: err.status || 500,
    path: req.originalUrl,
  });

  const status = err instanceof AppError ? err.status : err.status || 500;
  const response = { message: err.message || 'Internal Server Error' };
  if (err.details) response.details = err.details;
  res.status(status).json(response);
});


app.listen(PORT, () => {
  logger.info(`Server running on http://localhost:${PORT}`);
});
