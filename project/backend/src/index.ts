import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/errorHandler';
import { requestLogger } from './middleware/requestLogger';
import { ApiError } from './types';
import logger from './utils/logger';

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// Health check endpoint
app.get('/health', (req: express.Request, res: express.Response) => {
  res.status(200).json({ status: 'ok' });
});

// Welcome endpoint
app.get('/welcome', (req: express.Request, res: express.Response) => {
  logger.info(`Welcome endpoint accessed: ${req.method} ${req.path}`);
  res.status(200).json({ message: 'Welcome to the Express API Service!' });
});

// Error handling
app.use((err: ApiError, req: express.Request, res: express.Response, next: express.NextFunction) => {
  logger.error(`Error occurred: ${err.message}`, {
    statusCode: err.statusCode,
    errors: err.errors,
    stack: err.stack,
  });
  errorHandler(err, req, res, next);
});

// 404 handler
app.use((req: express.Request, res: express.Response) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested resource does not exist'
  });
});

// Start server
app.listen(port, () => {
  logger.info(`🚀 Server running on port ${port}`);
  logger.info(`Environment: ${process.env.NODE_ENV}`);
});

export default app;
