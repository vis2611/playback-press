// server/src/middleware/auth.ts
import { verifyToken } from '@clerk/backend';
import { Request, Response, NextFunction } from 'express';

// Extend Express Request type
declare global {
  namespace Express {
    interface Request {
      auth: {
        userId: string;
        sessionId?: string;
        [key: string]: any;
      };
    }
  }
}

// Manual, reliable Clerk auth middleware
export const clerkAuthMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const sessionToken = req.cookies?.__session;
    
    if (!sessionToken) {
      console.log('🍪 No __session cookie found');
      req.auth = { userId: '' };
      return next();
    }

    // Verify token directly with Clerk
    const claims = await verifyToken(sessionToken, {
      secretKey: process.env.CLERK_SECRET_KEY!,
    });

    if (claims?.sub) {
      req.auth = {
        userId: claims.sub,
        sessionId: claims.sid,
      };
      console.log('✅ Clerk Auth Verified:', claims.sub);
    } else {
      req.auth = { userId: '' };
    }
  } catch (error) {
    console.error('❌ Clerk verification error:', error);
    req.auth = { userId: '' };
  }
  
  next();
};

// Route protection helper
export const protectRoute = (req: Request, res: Response, next: NextFunction) => {
  if (!req.auth?.userId) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
};