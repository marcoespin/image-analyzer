import express, { Application } from 'express';
import cors from 'cors';
import { apiRoutes } from './routes/api.routes';
import { errorMiddleware } from './middlewares/error.middleware';

const app: Application = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api', apiRoutes);

// Global Error Handler (must be last)
app.use(errorMiddleware);

export { app };

