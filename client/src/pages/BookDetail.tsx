import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../lib/api';
import { AuthHeader } from '../components/AuthWrapper';

interface Chapter {
  _id: string;
  bookSlug: string;
  slug: string;
  title: string;
  description?: string;
  chapterNumber: number;
  playbackCount: number;
  estimatedDurationMin?: number;
}

interface Book {
  _id: string;
  slug: string;
  title: string;
  description?: string;
  language: string;
  level: string;
  authorName: string;
  tags: string[];
  coverImageUrl?: string;
  estimatedReadTimeMin?: number;
  viewCount: number;
}

export const BookDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchBookDetail(slug);
    }
  }, [slug]);

  const fetchBookDetail = async (bookSlug: string) => {
    try {
      const { data } = await api.get(`/books/${bookSlug}`);
      setBook(data.book);
      setChapters(data.chapters);
    } catch (error) {
      console.error('Failed to fetch book:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <AuthHeader />
        <div className="flex items-center justify-center h-screen">
          <div className="text-xl text-gray-600">Loading book...</div>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50">
        <AuthHeader />
        <div className="max-w-4xl mx-auto p-6">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Book Not Found
            </h1>
            <Link to="/" className="text-blue-600 hover:underline">
              ← Back to books
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AuthHeader />

      <main className="max-w-5xl mx-auto p-6">
        {/* Book Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
          <div className="flex items-start gap-6">
            {/* Cover */}
            <div className="w-32 h-40 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-4xl">📚</span>
            </div>

            {/* Info */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {book.title}
              </h1>

              <p className="text-gray-600 mb-4">
                {book.description || 'No description available'}
              </p>

              <div className="flex items-center gap-4 mb-4">
                <span className="text-sm text-gray-600">
                  By <span className="font-medium text-gray-900">{book.authorName}</span>
                </span>
                <span className="text-gray-300">•</span>
                <span className="text-sm text-gray-600 capitalize">{book.level}</span>
                <span className="text-gray-300">•</span>
                <span className="text-sm text-gray-600">{book.language}</span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {book.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <span>{book.viewCount} views</span>
                {book.estimatedReadTimeMin && (
                  <span>~{book.estimatedReadTimeMin} min read</span>
                )}
                <span>{chapters.length} chapters</span>
              </div>

              {/* CTA Button */}
              <button className="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition">
                Add to your bookshelf for free!
              </button>
            </div>
          </div>
        </div>

        <Link
          to={`/author/create-chapter/${book.slug}`}
          className="mt-4 inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition"
        >
          ➕ Add Chapter
        </Link>

        {/* Table of Contents */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Table of Contents
          </h2>

          <div className="space-y-4">
            {chapters.map((chapter) => (
              <div
                key={chapter._id}
                className="border-b border-gray-100 last:border-0 pb-4 last:pb-0"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {chapter.chapterNumber}. {chapter.title}
                    </h3>
                    {chapter.description && (
                      <p className="text-sm text-gray-600 mt-1">
                        {chapter.description}
                      </p>
                    )}
                  </div>
                  <div className="text-sm text-gray-500">
                    {chapter.playbackCount} playbacks
                  </div>
                </div>

                {/* Link to chapter detail page */}
                <Link
                  to={`/book/${chapter.bookSlug}/chapter/${chapter.slug}`}
                  className="text-sm text-blue-600 hover:underline"
                >
                  View {chapter.playbackCount} playbacks →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};