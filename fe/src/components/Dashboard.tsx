import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useArticles, type Article } from "../hooks/useArticles";

export const Dashboard = () => {
    const navigate = useNavigate();
    const { articles, loading, error, deleteArticle } = useArticles();
    const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

    if (loading) {
        return (
            <div>
                <div className="flex justify-center items-center h-screen">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                </div>
            </div>
        );
    }

    if (selectedArticle) {
        return (
            <div>
                <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                    <div className="max-w-3xl mx-auto px-4 py-8">
                        <button
                            onClick={() => setSelectedArticle(null)}
                            className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            ← Back to Articles
                        </button>

                        <article className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                                {selectedArticle.title}
                            </h1>
                            <p className="text-gray-500 dark:text-gray-400 mb-6">
                                {new Date(selectedArticle.created_at).toLocaleDateString()}
                            </p>
                            <div className="prose dark:prose-invert max-w-none">
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg whitespace-pre-wrap">
                                    {selectedArticle.article}
                                </p>
                            </div>
                        </article>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto px-4 py-8">
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            My Articles
                        </h1>
                        <button
                            onClick={() => navigate("/create-article")}
                            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                        >
                            Create Article
                        </button>
                    </div>

                    {error && (
                        <div className="p-4 mb-6 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400">
                            {error}
                        </div>
                    )}

                    {articles.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-xl text-gray-500 dark:text-gray-400 mb-4">
                                No articles yet. Start writing!
                            </p>
                            <a
                                href="/create"
                                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                                Create Article
                            </a>
                        </div>
                    ) : (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {articles.map((article) => (
                                <div
                                    key={article.id}
                                    className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                                    onClick={() => setSelectedArticle(article)}
                                >
                                    <div className="p-6">
                                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                                            {article.title}
                                        </h2>
                                        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 text-sm">
                                            {article.article}
                                        </p>
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs text-gray-500 dark:text-gray-500">
                                                {new Date(article.created_at).toLocaleDateString()}
                                            </span>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    deleteArticle(article.id);
                                                }}
                                                className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};