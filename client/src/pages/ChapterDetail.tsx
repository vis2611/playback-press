import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../lib/api';
import { AuthHeader } from '../components/AuthWrapper';

interface Playback {
    _id: string;
    slug: string;
    title: string;
    totalSteps: number;
    language: string;
    createdAt: string;
}

export const ChapterDetail: React.FC = () => {
    const { bookSlug, chapterSlug } = useParams<{
        bookSlug: string;
        chapterSlug: string
    }>();

    const [playbacks, setPlaybacks] = useState<Playback[]>([]);
    const [chapter, setChapter] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (bookSlug && chapterSlug) {
            fetchChapterData();
        }
    }, [bookSlug, chapterSlug]);

    const fetchChapterData = async () => {
        try {
            // Fetch all playbacks for THIS chapter only
            const { data } = await api.get('/playbacks/chapter', {
                params: {
                    bookSlug,
                    chapterSlug  // ← Both params must be sent
                }
            });

            setPlaybacks(data);

            // Fetch chapter info
            const chapterRes = await api.get(`/books/${bookSlug}`);
            const chapterInfo = chapterRes.data.chapters.find(
                (c: any) => c.slug === chapterSlug
            );
            setChapter(chapterInfo);

        } catch (error) {
            console.error('Failed to fetch chapter:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50">
                <AuthHeader />
                <div className="flex items-center justify-center h-screen">
                    Loading chapter...
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <AuthHeader />

            <main className="max-w-6xl mx-auto p-6">
                {/* Back Button */}
                <Link
                    to={`/book/${bookSlug}`}
                    className="inline-flex items-center text-blue-600 hover:underline mb-4"
                >
                    ← Back to Book
                </Link>

                {/* Chapter Header */}
                <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        {chapter?.title || `Chapter: ${chapterSlug}`}
                    </h1>
                    {chapter?.description && (
                        <p className="text-gray-600">{chapter.description}</p>
                    )}
                    {/* Add this button after the chapter description */}
                    <div className="flex gap-3 mt-4">
                        <Link
                            to={`/author/import?bookSlug=${bookSlug}&chapterSlug=${chapterSlug}`}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                        >
                            📥 Import Playback to This Chapter
                        </Link>
                    </div>
                    <div className="mt-4 text-sm text-gray-500">
                        {playbacks.length} interactive playbacks
                    </div>
                </div>

                {/* Playbacks List */}
                <div className="grid gap-4">
                    {playbacks.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                            <p className="text-gray-500">No playbacks in this chapter yet.</p>
                        </div>
                    ) : (
                        playbacks.map((playback) => (
                            <Link
                                key={playback._id}
                                to={`/playback/${playback.slug}`}
                                className="block bg-white rounded-lg border border-gray-200 p-6 hover:border-blue-500 hover:shadow-lg transition"
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                            {playback.title}
                                        </h3>
                                        <div className="flex items-center gap-4 text-sm text-gray-600">
                                            <span>{playback.totalSteps} steps</span>
                                            <span>•</span>
                                            <span className="capitalize">{playback.language}</span>
                                        </div>
                                    </div>
                                    <div className="text-blue-600 font-medium">
                                        Start →
                                    </div>
                                </div>
                            </Link>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
};