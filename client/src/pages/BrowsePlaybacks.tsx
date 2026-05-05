import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { AuthHeader } from '../components/AuthWrapper';

interface Playback {
  _id: string;
  slug: string;
  title: string;
  language: string;
  totalSteps: number;
  bookSlug: string;
  chapterSlug: string;
  createdAt: string;
}

export const BrowsePlaybacks: React.FC = () => {
  const [playbacks, setPlaybacks] = useState<Playback[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchPlaybacks();
  }, []);

  const fetchPlaybacks = async () => {
    try {
      const { data } = await api.get('/playbacks');
      setPlaybacks(data);
    } catch (error) {
      console.error('Failed to fetch playbacks:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPlaybacks = playbacks.filter(p =>
    p.title.toLowerCase().includes(filter.toLowerCase()) ||
    p.language.toLowerCase().includes(filter.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white">
        <AuthHeader />
        <div className="flex items-center justify-center h-screen">
          <div className="text-xl">Loading playbacks...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <AuthHeader />
      
      <main className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">📚 Browse Playbacks</h1>
          <p className="text-gray-400">
            Learn by watching code evolve step-by-step
          </p>
        </div>

        {/* Search/Filter */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by title or language..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full max-w-md px-4 py-2 bg-gray-900 border border-gray-800 rounded-lg focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Playbacks Grid */}
        {filteredPlaybacks.length === 0 ? (
          <div className="text-center py-12 bg-gray-900 rounded-lg border border-gray-800">
            <p className="text-gray-400 text-lg">No playbacks found</p>
            <p className="text-gray-500 text-sm mt-2">
              {playbacks.length === 0 
                ? "Import some playbacks to get started!" 
                : "Try a different search term"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlaybacks.map((playback) => (
              <Link
                key={playback._id}
                to={`/playback/${playback.slug}`}
                className="block p-6 bg-gray-900 rounded-lg border border-gray-800 hover:border-blue-500 hover:shadow-lg transition-all duration-200 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition">
                    {playback.title}
                  </h3>
                  <span className="px-2 py-1 bg-blue-900/50 text-blue-300 text-xs rounded">
                    {playback.totalSteps} steps
                  </span>
                </div>
                
                <div className="space-y-2 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Language:</span>
                    <span className="text-gray-300 capitalize">{playback.language}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Book:</span>
                    <span className="text-gray-300">{playback.bookSlug || 'N/A'}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Chapter:</span>
                    <span className="text-gray-300">{playback.chapterSlug || 'N/A'}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-800">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">
                      {new Date(playback.createdAt).toLocaleDateString()}
                    </span>
                    <span className="text-blue-400 group-hover:translate-x-1 transition-transform">
                      Watch →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-gray-900 rounded-lg">
              <div className="text-2xl font-bold text-blue-400">{playbacks.length}</div>
              <div className="text-sm text-gray-400">Total Playbacks</div>
            </div>
            <div className="p-4 bg-gray-900 rounded-lg">
              <div className="text-2xl font-bold text-purple-400">
                {new Set(playbacks.map(p => p.language)).size}
              </div>
              <div className="text-sm text-gray-400">Languages</div>
            </div>
            <div className="p-4 bg-gray-900 rounded-lg">
              <div className="text-2xl font-bold text-green-400">
                {playbacks.reduce((acc, p) => acc + p.totalSteps, 0)}
              </div>
              <div className="text-sm text-gray-400">Total Steps</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};