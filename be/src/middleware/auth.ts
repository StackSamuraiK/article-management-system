import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

// Extend Express Request type to include userId
declare global {
   namespace Express {
      interface Request {
         userId?: number;
         userEmail?: string;
         userName?: string;
      }
   }
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
   try {
      const token = req.headers.authorization?.split(' ')[1]; // Bearer <token>

      if (!token) {
         return res.status(401).json({
            message: "No token provided"
         });
      }

      const decoded = jwt.verify(token, JWT_SECRET) as any;

      // Attach user info to request object
      req.userId = decoded.id;
      req.userEmail = decoded.email;
      req.userName = decoded.name;

      next();
   } catch (error) {
      return res.status(401).json({
         message: "Invalid or expired token",
         error: error instanceof Error ? error.message : "Unknown error"
      });
   }
};
