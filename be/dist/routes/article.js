import express from "express";
import { CreateArticleSchema, UpdateArticleSchema } from "../types/articleTypes.js";
import pool from "../db/db.js";
import { authMiddleware } from "../middleware/auth.js";
export const articleRouter = express.Router();
articleRouter.use(authMiddleware);
articleRouter.post('/create', async (req, res) => {
    const result = CreateArticleSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            message: "Invalid input",
            errors: result.error
        });
    }
    try {
        const { title, article } = result.data;
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }
        const query = 'INSERT INTO articles (title, article, user_id) VALUES ($1, $2, $3) RETURNING id, title, article, user_id, created_at';
        const dbResult = await pool.query(query, [title, article, userId]);
        const createdArticle = dbResult.rows[0];
        return res.status(201).json({
            message: "Article created successfully",
            article: createdArticle
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error instanceof Error ? error.message : "Unknown error"
        });
    }
});
articleRouter.get('/view', async (req, res) => {
    try {
        const userId = req.userId;
        let query = 'SELECT id, title, article, user_id, created_at, updated_at FROM articles WHERE user_id = $1 ORDER BY created_at DESC';
        const dbResult = await pool.query(query, [userId]);
        return res.status(200).json({
            message: "Articles retrieved successfully",
            articles: dbResult.rows,
            count: dbResult.rows.length
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error instanceof Error ? error.message : "Unknown error"
        });
    }
});
articleRouter.get('/view/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;
        const query = 'SELECT id, title, article, user_id, created_at, updated_at FROM articles WHERE id = $1 AND user_id = $2';
        const dbResult = await pool.query(query, [id, userId]);
        if (dbResult.rows.length === 0) {
            return res.status(404).json({
                message: "Article not found"
            });
        }
        return res.status(200).json({
            message: "Article retrieved successfully",
            article: dbResult.rows[0]
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error instanceof Error ? error.message : "Unknown error"
        });
    }
});
articleRouter.put('/update/:id', async (req, res) => {
    const result = UpdateArticleSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            message: "Invalid input",
            errors: result.error
        });
    }
    try {
        const { id } = req.params;
        const userId = req.userId;
        const { title, article } = result.data;
        const checkQuery = 'SELECT id FROM articles WHERE id = $1 AND user_id = $2';
        const checkResult = await pool.query(checkQuery, [id, userId]);
        if (checkResult.rows.length === 0) {
            return res.status(404).json({
                message: "Article not found or unauthorized"
            });
        }
        let query = 'UPDATE articles SET';
        const params = [];
        let paramCount = 1;
        if (title) {
            query += ` title = $${paramCount}`;
            params.push(title);
            paramCount++;
        }
        if (article) {
            if (title)
                query += ',';
            query += ` article = $${paramCount}`;
            params.push(article);
            paramCount++;
        }
        query += `, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramCount} RETURNING id, title, article, user_id, created_at, updated_at`;
        params.push(id);
        const dbResult = await pool.query(query, params);
        return res.status(200).json({
            message: "Article updated successfully",
            article: dbResult.rows[0]
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error instanceof Error ? error.message : "Unknown error"
        });
    }
});
articleRouter.delete('/delete/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;
        // Check if article exists and belongs to user
        const checkQuery = 'SELECT id FROM articles WHERE id = $1 AND user_id = $2';
        const checkResult = await pool.query(checkQuery, [id, userId]);
        if (checkResult.rows.length === 0) {
            return res.status(404).json({
                message: "Article not found or unauthorized"
            });
        }
        const deleteQuery = 'DELETE FROM articles WHERE id = $1 RETURNING id, title';
        const dbResult = await pool.query(deleteQuery, [id]);
        return res.status(200).json({
            message: "Article deleted successfully",
            article: dbResult.rows[0]
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error instanceof Error ? error.message : "Unknown error"
        });
    }
});
articleRouter.put('/update/:id', async (req, res) => {
    const result = UpdateArticleSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            message: "Invalid input",
            errors: result.error
        });
    }
    try {
        const { id } = req.params;
        const { title, article } = result.data;
        const checkQuery = 'SELECT id FROM articles WHERE id = $1';
        const checkResult = await pool.query(checkQuery, [id]);
        if (checkResult.rows.length === 0) {
            return res.status(404).json({
                message: "Article not found"
            });
        }
        let query = 'UPDATE articles SET';
        const params = [];
        let paramCount = 1;
        if (title) {
            query += ` title = $${paramCount}`;
            params.push(title);
            paramCount++;
        }
        if (article) {
            if (title)
                query += ',';
            query += ` article = $${paramCount}`;
            params.push(article);
            paramCount++;
        }
        query += `, updated_at = CURRENT_TIMESTAMP WHERE id = $${paramCount} RETURNING id, title, article, user_id, created_at, updated_at`;
        params.push(id);
        const dbResult = await pool.query(query, params);
        return res.status(200).json({
            message: "Article updated successfully",
            article: dbResult.rows[0]
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error instanceof Error ? error.message : "Unknown error"
        });
    }
});
articleRouter.delete('/delete/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const checkQuery = 'SELECT id FROM articles WHERE id = $1';
        const checkResult = await pool.query(checkQuery, [id]);
        if (checkResult.rows.length === 0) {
            return res.status(404).json({
                message: "Article not found"
            });
        }
        const deleteQuery = 'DELETE FROM articles WHERE id = $1 RETURNING id, title';
        const dbResult = await pool.query(deleteQuery, [id]);
        return res.status(200).json({
            message: "Article deleted successfully",
            article: dbResult.rows[0]
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error instanceof Error ? error.message : "Unknown error"
        });
    }
});
//# sourceMappingURL=article.js.map