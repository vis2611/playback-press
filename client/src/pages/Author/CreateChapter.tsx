import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../../lib/api';
import { AuthHeader } from '../../components/AuthWrapper';

export const CreateChapter: React.FC = () => {
    const { bookSlug } = useParams<{ bookSlug: string }>();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        chapterNumber: 1,
        estimatedDurationMin: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const slug = formData.title.toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-|-$/g, '');

            const { data } = await api.post(`/books/${bookSlug}/chapters`, {
                ...formData,
                slug,
                estimatedDurationMin: formData.estimatedDurationMin ? Number(formData.estimatedDurationMin) : undefined,
            });

            navigate(`/book/${bookSlug}/chapter/${data.slug}`);
        } catch (err: any) {
            setError(err.response?.data?.error || 'Failed to create chapter');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <AuthHeader />

            <main className="max-w-3xl mx-auto p-6">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Create New Chapter</h1>
                    <p className="text-gray-600 mt-2">
                        Add a chapter to your book
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
                    {error && (
                        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded">
                            {error}
                        </div>
                    )}

                    {/* Chapter Number */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Chapter Number *
                        </label>
                        <input
                            type="number"
                            required
                            min={1}
                            value={formData.chapterNumber}
                            onChange={(e) => setFormData({ ...formData, chapterNumber: Number(e.target.value) })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                        />
                    </div>

                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Chapter Title *
                        </label>
                        <input
                            type="text"
                            required
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            placeholder="e.g., Javascript Fundamentals"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Description
                        </label>
                        <textarea
                            rows={3}
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Learn the fundamentals of JavaScript..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                        />
                    </div>

                    {/* Estimated Duration */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Estimated Duration (minutes)
                        </label>
                        <input
                            type="number"
                            value={formData.estimatedDurationMin}
                            onChange={(e) => setFormData({ ...formData, estimatedDurationMin: e.target.value })}
                            placeholder="15"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium rounded-lg transition"
                        >
                            {loading ? 'Creating Chapter...' : 'Create Chapter'}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate(`/book/${bookSlug}`)}
                            className="flex-1 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
};