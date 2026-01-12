import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api";

export interface Article {
    id: number;
    title: string;
    article: string;
    user_id: number;
    created_at: string;
    updated_at: string;
}

export const useArticles = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchArticles();
    }, []);

    const fetchArticles = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");

            if (!token) {
                setError("No authentication token found");
                return;
            }

            const response = await axios.get(`${API_URL}/article/view`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setArticles(response.data.articles);
            setError("");
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to fetch articles");
        } finally {
            setLoading(false);
        }
    };

    const deleteArticle = async (articleId: number) => {
        try {
            const token = localStorage.getItem("token");

            await axios.delete(`${API_URL}/article/delete/${articleId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            // Remove article from state
            setArticles(articles.filter(article => article.id !== articleId));
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to delete article");
        }
    };

    return {
        articles,
        loading,
        error,
        fetchArticles,
        deleteArticle
    };
};
