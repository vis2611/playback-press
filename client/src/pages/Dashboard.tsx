import { useEffect, useState } from 'react';
import { useAuth, useUser } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { AuthHeader } from '../components/AuthWrapper';

interface Progress {
  _id: string;
  playbackSlug: string;
  lastStepViewed: number;
  completionPercent: number;
  isCompleted: boolean;
  updatedAt: string;
}

export const Dashboard: React.FC = () => {
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const [progress, setProgress] = useState<Progress[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSignedIn) return;
    api.get('/progress/me')
      .then(res => setProgress(res.data))
      .catch(() => setProgress([]))
      .finally(() => setLoading(false));
  }, [isSignedIn]);

  if (!isSignedIn) {
    return <div className="flex items-center justify-center h-screen bg-gray-900 text-gray-300">Please sign in to view dashboard</div>;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <AuthHeader />
      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Welcome back, {user?.firstName || 'Learner'} 👋</h1>
        
        {loading ? (
          <div className="grid gap-4">
            {[1,2,3].map(i => <div key={i} className="h-24 bg-gray-800 rounded animate-pulse" />)}
          </div>
        ) : progress.length === 0 ? (
          <div className="text-center py-12 bg-gray-900 rounded-lg border border-gray-800">
            <p className="text-gray-400">No progress yet. Start watching a playback!</p>
            <Link to="/" className="mt-4 inline-block px-4 py-2 bg-blue-600 rounded hover:bg-blue-500">
              Browse Playbacks
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {progress.map(p => (
              <Link 
                key={p._id} 
                to={`/playback/${p.playbackSlug}`}
                className="block p-4 bg-gray-900 rounded-lg border border-gray-800 hover:border-blue-500 transition"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">{p.playbackSlug.replace(/-/g, ' ').toUpperCase()}</span>
                  <span className={`text-sm px-2 py-1 rounded ${p.isCompleted ? 'bg-green-900 text-green-300' : 'bg-blue-900 text-blue-300'}`}>
                    {p.isCompleted ? 'Completed' : 'In Progress'}
                  </span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all" 
                    style={{ width: `${p.completionPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm text-gray-400 mt-1">
                  <span>{p.lastStepViewed} steps viewed</span>
                  <span>{p.completionPercent}%</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};