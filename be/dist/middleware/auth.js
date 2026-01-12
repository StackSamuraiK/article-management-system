import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";
export const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]; // Bearer <token>
        if (!token) {
            return res.status(401).json({
                message: "No token provided"
            });
        }
        const decoded = jwt.verify(token, JWT_SECRET);
        // Attach user info to request object
        req.userId = decoded.id;
        req.userEmail = decoded.email;
        req.userName = decoded.name;
        next();
    }
    catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token",
            error: error instanceof Error ? error.message : "Unknown error"
        });
    }
};
//# sourceMappingURL=auth.js.map