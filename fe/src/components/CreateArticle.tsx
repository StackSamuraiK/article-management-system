import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:3000/api";

declare global {
    interface Window {
        SpeechRecognition: any;
        webkitSpeechRecognition: any;
    }
}

export const CreateArticle = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: "",
        article: ""
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef<any>(null);

    // Initialize Speech Recognition
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;

            recognitionRef.current.onstart = () => {
                setIsListening(true);
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };

            recognitionRef.current.onresult = (event: any) => {
                let interimTranscript = "";
                let finalTranscript = "";

                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const transcript = event.results[i][0].transcript;

                    if (event.results[i].isFinal) {
                        finalTranscript += transcript + " ";
                    } else {
                        interimTranscript += transcript;
                    }
                }

                if (finalTranscript) {
                    setFormData(prev => ({
                        ...prev,
                        article: prev.article + finalTranscript
                    }));
                }
            };

            recognitionRef.current.onerror = (event: any) => {
                setError(`Speech recognition error: ${event.error}`);
            };
        }
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setError("");
    };

    const toggleMicrophone = () => {
        if (!recognitionRef.current) {
            setError("Speech recognition is not supported in your browser");
            return;
        }

        if (isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        } else {
            recognitionRef.current.start();
            setIsListening(true);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!formData.title.trim()) {
            setError("Title is required");
            return;
        }

        if (!formData.article.trim()) {
            setError("Article content is required");
            return;
        }

        setLoading(true);

        try {
            const token = localStorage.getItem("token");

            if (!token) {
                setError("No authentication token found");
                return;
            }

            await axios.post(`${API_URL}/article/create`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setSuccess("Article created successfully! Redirecting...");
            setFormData({ title: "", article: "" });

            setTimeout(() => {
                navigate("/");
            }, 1500);
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to create article");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                {/* Back Button */}
                <button
                    onClick={() => navigate("/")}
                    className="mb-6 flex items-center gap-2 px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Dashboard
                </button>

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        Create a New Article
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Share your thoughts with the world. Use the microphone button to write with voice!
                    </p>
                </div>

                {/* Error Alert */}
                {error && (
                    <div className="mb-6 p-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400">
                        {error}
                    </div>
                )}

                {/* Success Alert */}
                {success && (
                    <div className="mb-6 p-4 text-sm text-green-800 rounded-lg bg-green-50 dark:bg-gray-800 dark:text-green-400">
                        {success}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 space-y-6">
                    {/* Title Input */}
                    <div>
                        <label className="block mb-3 text-sm font-semibold text-gray-900 dark:text-white">
                            Article Title
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter your article title..."
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400 transition"
                            required
                        />
                    </div>

                    {/* Article Content */}
                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <label className="block text-sm font-semibold text-gray-900 dark:text-white">
                                Article Content
                            </label>
                            <button
                                type="button"
                                onClick={toggleMicrophone}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
                                    isListening
                                        ? "bg-red-500 text-white hover:bg-red-600"
                                        : "bg-blue-500 text-white hover:bg-blue-600"
                                }`}
                            >
                                <svg
                                    className={`w-5 h-5 ${isListening ? "animate-pulse" : ""}`}
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 18a1 1 0 11-2 0 5 5 0 10-10 0 1 1 0 01-2 0 7.001 7.001 0 006-10.07zM9 9a1 1 0 100-2 1 1 0 000 2z" />
                                </svg>
                                {isListening ? "Stop Listening..." : "Start Listening"}
                            </button>
                        </div>

                        <div className="relative">
                            <textarea
                                name="article"
                                value={formData.article}
                                onChange={handleChange}
                                placeholder="Write your article here... or use the microphone button to speak!"
                                rows={12}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400 resize-none transition"
                                required
                            />
                            {isListening && (
                                <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 px-3 py-2 rounded-lg text-sm">
                                    <span className="inline-block w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                                    Listening...
                                </div>
                            )}
                        </div>
                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                            {formData.article.length} characters
                        </p>
                    </div>

                    {/* Submit Button */}
                    <div className="flex gap-4 pt-6">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        >
                            {loading ? "Creating Article..." : "Publish Article"}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="flex-1 px-6 py-3 bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-lg hover:bg-gray-400 dark:hover:bg-gray-600 transition"
                        >
                            Cancel
                        </button>
                    </div>
                </form>

                {/* Info Section */}
                <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200 dark:border-blue-700">
                    <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                        💡 Tip: Using Speech Recognition
                    </h3>
                    <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1 list-disc list-inside">
                        <li>Click the microphone button to start speaking</li>
                        <li>The text will be automatically added to your article</li>
                        <li>Click again to stop listening</li>
                        <li>Works best in a quiet environment</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};