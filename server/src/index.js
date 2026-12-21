
import 'dotenv/config';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import auth from './routes/auth.js';
import products from './routes/products.js';
import orders from './routes/orders.js';
import custom from './routes/custom.js';
import { optionalAuth } from './middleware/auth.js';

// Load local environment variables without overriding Vercel.
dotenv.config({
  path: fileURLToPath(new URL('../.env', import.meta.url)),
  override: false,
});

const app = express();

// Trust the hosting proxy.
app.set('trust proxy', 1);

// Reuse MongoDB connections.
let connectionPromise = null;

async function connectDatabase() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing');
  }

  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is missing');
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(
      process.env.MONGODB_URI,
      {
        serverSelectionTimeoutMS: 10000,
        maxPoolSize: 10,
      }
    ).catch((error) => {
      connectionPromise = null;
      throw error;
    });
  }

  await connectionPromise;
  return mongoose.connection;
}

// Security middleware.
app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_URL
    ?.split(',')
    .map((url) => url.trim()) || [
      'http://localhost:5173',
      'https://zf-craft.vercel.app',
    ],
}));

app.use(express.json({ limit: '100kb' }));

// Connect database before processing API requests.
app.use('/api', async (req, res, next) => {
  try {
    await connectDatabase();
    next();
  } catch (error) {
    console.error('Database connection error:', error);

    res.status(503).json({
      error: 'Database connection unavailable',
    });
  }
});

// API rate limiting.
app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many requests. Please try again later.',
  },
}));

// Health endpoint.
app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

// Authentication middleware.
app.use(optionalAuth);

// Existing API routes.
app.use('/api/auth', auth);
app.use('/api/products', products);
app.use('/api/orders', orders);
app.use('/api/custom-requests', custom);

// API not found.
app.use('/api', (req, res) => {
  res.status(404).json({
    error: 'API endpoint not found',
  });
});

// Error handling.
app.use((err, req, res, next) => {
  console.error(err);

  if (err.name === 'ZodError') {
    return res.status(400).json({
      error: err.issues.map((i) => i.message).join('; '),
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      error: 'Duplicate value',
    });
  }

  res.status(err.status || 500).json({
    error: err.status
      ? err.message
      : 'Request failed',
  });
});

// Start standalone server only outside Vercel.
if (!process.env.VERCEL) {
  const port = process.env.PORT || 5001;

  connectDatabase()
    .then(() => {
      app.listen(port, () => {
        console.log(`Z&F Crafts API listening on ${port}`);
      });
    })
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}

// Export Express application for Vercel.
export default app;
