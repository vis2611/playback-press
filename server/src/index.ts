// server/src/index.ts
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import { connectDB } from './config/db';
import { clerkAuthMiddleware, protectRoute } from './middleware/auth';
import playbackRoutes from './routes/playbackRoutes';
import progressRoutes from './routes/progressRoutes';
import importRoutes from './routes/importRoutes';
import bookRoutes from './routes/bookRoutes';

// Verify env vars load correctly
console.log('🔑 CLERK_SECRET_KEY loaded:', process.env.CLERK_SECRET_KEY?.startsWith('sk_test_') ? '✅ Yes' : '❌ No');

const app = express();
const PORT = process.env.PORT || 4000;

// 1. CORS
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

// 2. Cookie Parser (MUST be before JSON parser)
app.use(cookieParser());

// 3. JSON Parser
app.use(express.json({ limit: '10mb' }));




// 4. Clerk Auth (Manual verification)
app.use(clerkAuthMiddleware);

// Debug middleware for import routes
app.use('/api/import', (req: any, res, next) => {
  console.log('🔍 Import Request:', {
    path: req.path,
    hasAuth: !!req.auth?.userId,
    userId: req.auth?.userId,
  });
  next();
});

// 5. Routes
app.use('/api/books', bookRoutes);
app.use('/api/playbacks', playbackRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/import', importRoutes);


// Health & Test endpoints
app.get('/api/health', (_, res) => res.json({ status: 'ok' }));

app.get('/api/test-auth', (req: any, res) => {
  res.json({
    authenticated: !!req.auth?.userId,
    userId: req.auth?.userId,
    envKeyLoaded: !!process.env.CLERK_SECRET_KEY?.startsWith('sk_test_'),
  });
});

// Error handler
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Server Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start
connectDB(process.env.MONGODB_URI || 'mongodb://localhost:27017/playback_db').then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server: http://localhost:${PORT}`);
    console.log(`🔐 Auth: Manual token verification enabled`);
  });
});