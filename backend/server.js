import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import connectDB from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import userRoutes from './routes/userRoutes.js';

import { notFound, errorHandler } from './middleware/errorMiddleware.js';

dotenv.config();

connectDB();

const app = express();

const envOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:5173',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5173',
  'https://stylehub-dress.vercel.app',
  ...envOrigins
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        /^https:\/\/stylehub-[a-z0-9-]+\.vercel\.app$/i.test(origin)
      ) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'STYLEHUB Fashion E-Commerce Backend is Online!',
    endpoints: {
      health: '/api/health',
      products: '/api/products',
      auth: '/api/auth'
    }
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'online',
    service: 'STYLEHUB Fashion E-Commerce Backend',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/test-db', async (req, res) => {
  await connectDB();
  const hasMongoUri = Boolean(process.env.MONGO_URI);
  const isAtlas = process.env.MONGO_URI ? process.env.MONGO_URI.includes('mongodb+srv') : false;
  const readyState = mongoose.connection.readyState;
  const states = ['Disconnected', 'Connected', 'Connecting', 'Disconnecting'];
  res.json({
    hasMongoUri,
    isAtlas,
    dbStatus: states[readyState] || 'Unknown',
    readyState
  });
});

app.use('/api', async (req, res, next) => {
  if (req.path === '/health' || req.path === '/test-db') {
    return next();
  }
  try {
    const connected = await connectDB();
    if (!connected && mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database connection unavailable. Please verify MONGO_URI and Atlas network access.'
      });
    }
    next();
  } catch (err) {
    console.error('Database connection error in request:', err);
    return res.status(503).json({
      success: false,
      message: 'Database connection failed.'
    });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`STYLEHUB Backend server running on port ${PORT}`);
    console.log(`API endpoints accessible at http://localhost:${PORT}/api/`);
  });
}

export default app;
