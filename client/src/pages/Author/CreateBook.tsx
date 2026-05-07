import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../lib/api';
import { AuthHeader } from '../../components/AuthWrapper';

export const CreateBook: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '', description: '', language: 'javascript', level: 'beginner',
    authorName: '', tags: '', estimatedReadTimeMin: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/books', {
        ...formData, tags: formData.tags.split(',').map((t: string) => t.trim()).filter(Boolean),
        estimatedReadTimeMin: formData.estimatedReadTimeMin ? Number(formData.estimatedReadTimeMin) : undefined,
      });
      navigate(`/book/${data.slug}`);
    } catch (err: any) { alert(err.response?.data?.error); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen fade-in">
      <AuthHeader />
      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Create New Book</h1>
          <p className="text-slate-400">Structure your course and prepare for content.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface-900 border border-surface-800 rounded-xl p-8 space-y-6 shadow-soft">
          
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Book Title</label>
            <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="premium-input" placeholder="e.g., React Masterclass" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
            <textarea rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="premium-input" placeholder="What will students learn?" />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Author Name</label>
              <input required value={formData.authorName} onChange={e => setFormData({...formData, authorName: e.target.value})} className="premium-input" placeholder="Your Name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Language</label>
              <select value={formData.language} onChange={e => setFormData({...formData, language: e.target.value})} className="premium-input">
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="typescript">TypeScript</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Tags (comma separated)</label>
            <input value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} className="premium-input" placeholder="react, hooks, frontend" />
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full text-center">
            {loading ? 'Creating...' : 'Create Book'}
          </button>
        </form>
      </main>
    </div>
  );
};