import express from "express";
import { SignUpSchema, SignInSchema } from "../types/userTypes.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import pool from "../db/db.js";
export const userRouter = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";
userRouter.post('/signup', async (req, res) => {
    const result = SignUpSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            message: "Invalid input",
            errors: result.error
        });
    }
    try {
        const { email, password, name } = result.data;
        const hashedPassword = await bcrypt.hash(password, 10);
        const query = 'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email';
        const dbResult = await pool.query(query, [name, email, hashedPassword]);
        const user = dbResult.rows[0];
        const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '24h' });
        // Return token along with user data
        return res.status(201).json({
            message: "User created successfully",
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name
            }
        });
    }
    catch (error) {
        if (error instanceof Error && error.message.includes('duplicate key')) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }
        return res.status(500).json({
            message: "Internal server error",
            error: error instanceof Error ? error.message : "Unknown error"
        });
    }
});
// Signin route
userRouter.post('/signin', async (req, res) => {
    const result = SignInSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            message: "Invalid input",
            errors: result.error
        });
    }
    try {
        const { email, password } = result.data;
        // Find user in database
        const query = 'SELECT id, name, email, password FROM users WHERE email = $1';
        const dbResult = await pool.query(query, [email]);
        if (dbResult.rows.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }
        const user = dbResult.rows[0];
        // Verify password
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }
        // Generate JWT token
        const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '24h' });
        // Return only the token
        return res.status(200).json({
            message: "Sign in successful",
            token
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error instanceof Error ? error.message : "Unknown error"
        });
    }
});
// Update user route
userRouter.put('/update/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;
        // Validate input
        if (!name && !email) {
            return res.status(400).json({
                message: "At least one field (name or email) is required"
            });
        }
        let query = 'UPDATE users SET';
        const params = [];
        let paramCount = 1;
        if (name) {
            query += ` name = $${paramCount}`;
            params.push(name);
            paramCount++;
        }
        if (email) {
            if (name)
                query += ',';
            query += ` email = $${paramCount}`;
            params.push(email);
            paramCount++;
        }
        query += ` WHERE id = $${paramCount} RETURNING id, name, email`;
        params.push(id);
        const dbResult = await pool.query(query, params);
        if (dbResult.rows.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        const updatedUser = dbResult.rows[0];
        return res.status(200).json({
            message: "User updated successfully",
            user: {
                id: updatedUser.id,
                name: updatedUser.name,
                email: updatedUser.email
            }
        });
    }
    catch (error) {
        if (error instanceof Error && error.message.includes('duplicate key')) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }
        return res.status(500).json({
            message: "Internal server error",
            error: error instanceof Error ? error.message : "Unknown error"
        });
    }
});
//# sourceMappingURL=user.js.map