import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.API_PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
app.get('/api/v1/status', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      version: '0.1.0',
      service: 'polypulse-api',
      environment: process.env.NODE_ENV || 'development',
    },
  });
});

// Markets endpoints (placeholder)
app.get('/api/v1/markets', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      markets: [],
      meta: { total: 0, page: 1, limit: 10 },
    },
  });
});

// Users endpoints (placeholder)
app.get('/api/v1/users/:address', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      address: req.params.address,
      verificationStatus: 'PENDING',
      reputationScore: 0,
    },
  });
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: 'Endpoint not found',
    },
  });
});

// Error handler
app.use((err: Error, _req: Request, res: Response) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Internal server error',
    },
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Polypulse API server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
