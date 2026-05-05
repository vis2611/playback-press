import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { AuthHeader } from '../components/AuthWrapper';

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
  createdAt: string;
}

export const BookList: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const { data } = await api.get('/books');
      setBooks(data);

    } catch (error) {
      console.error('Failed to fetch books:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(filter.toLowerCase()) ||
    book.language.toLowerCase().includes(filter.toLowerCase()) ||
    book.tags.some(tag => tag.toLowerCase().includes(filter.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <AuthHeader />
        <div className="flex items-center justify-center h-screen">
          <div className="text-xl text-gray-600">Loading books...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AuthHeader />

      <main className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Popular Books
          </h1>
          <p className="text-gray-600">
            Learn by watching code evolve step-by-step
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by title, language, or tags..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full max-w-xl px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
          />
        </div>

        {/* Books Grid */}
        {filteredBooks.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-500 text-lg">No books found</p>
            <p className="text-gray-400 text-sm mt-2">
              {books.length === 0
                ? "Check back soon for new content!"
                : "Try a different search term"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBooks.map((book) => (
              <Link
                key={book._id}
                to={`/book/${book.slug}`}
                className="block bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-xl hover:border-blue-300 transition-all duration-300 group"
              >
                {/* Book Cover Placeholder */}
                <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <div className="text-white text-center p-4">
                    <div className="text-4xl mb-2">📚</div>
                    <h3 className="text-xl font-bold line-clamp-2">
                      {book.title}
                    </h3>
                  </div>
                </div>

                {/* Book Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                    {book.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {book.description || 'No description available'}
                  </p>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm text-gray-500">By</span>
                    <span className="text-sm font-medium text-gray-900">
                      {book.authorName}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {(book.tags || []).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
                    <span className="capitalize">{book.language}</span>
                    <span>{book.viewCount} views</span>
                    {book.estimatedReadTimeMin && (
                      <span>{book.estimatedReadTimeMin} min</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div className="p-6 bg-white rounded-lg border border-gray-200">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                {books.length}
              </div>
              <div className="text-sm text-gray-600">Total Books</div>
            </div>
            <div className="p-6 bg-white rounded-lg border border-gray-200">
              <div className="text-3xl font-bold text-purple-600 mb-1">
                {new Set(books.map(b => b.language)).size}
              </div>
              <div className="text-sm text-gray-600">Languages</div>
            </div>
            <div className="p-6 bg-white rounded-lg border border-gray-200">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {books.reduce((acc, b) => acc + b.viewCount, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Views</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};