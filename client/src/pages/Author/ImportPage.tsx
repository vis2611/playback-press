import { useState } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { api } from '../../lib/api';
import { AuthHeader } from '../../components/AuthWrapper';

export const ImportPage: React.FC = () => {
    const { isSignedIn } = useAuth();
    const [file, setFile] = useState<File | null>(null);
    const [bookSlug, setBookSlug] = useState('');
    const [chapterSlug, setChapterSlug] = useState('');
    const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const handleImport = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file || !bookSlug || !chapterSlug) {
            setMessage('Please fill all fields');
            return;
        }

        setStatus('uploading');
        try {
            const text = await file.text();
            const exportJson = JSON.parse(text);

            const { data } = await api.post('/import/storyteller', {
                bookSlug,
                chapterSlug,
                export: exportJson,
            });

            setStatus('success');
            setMessage(`✅ ${data.message}`);

            // Reset form
            setFile(null);
            setBookSlug('');
            setChapterSlug('');
        } catch (err: any) {
            setStatus('error');
            setMessage(`❌ ${err.response?.data?.error || 'Import failed'}`);
        }
    };

    if (!isSignedIn) {
        return <div className="p-8 text-center">Please sign in to import playbacks</div>;
    }

    return (
        <div className="min-h-screen bg-gray-950 text-white">
            <AuthHeader />
            <main className="max-w-2xl mx-auto p-6">
                <h1 className="text-2xl font-bold mb-6">📥 Import Storyteller Playback</h1>

                <form onSubmit={handleImport} className="space-y-4 bg-gray-900 p-6 rounded-lg border border-gray-800">
                    <div>
                        <label className="block text-sm text-gray-300 mb-1">Book Slug</label>
                        <input
                            type="text"
                            value={bookSlug}
                            onChange={(e) => setBookSlug(e.target.value)}
                            placeholder="e.g., javascript-fundamentals"
                            className="w-full px-3 py-2 bg-gray-800 rounded border border-gray-700 focus:border-blue-500 outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-300 mb-1">Chapter Slug</label>
                        <input
                            type="text"
                            value={chapterSlug}
                            onChange={(e) => setChapterSlug(e.target.value)}
                            placeholder="e.g., chapter-1-intro"
                            className="w-full px-3 py-2 bg-gray-800 rounded border border-gray-700 focus:border-blue-500 outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-300 mb-1">Storyteller Export (.json)</label>
                        <input
                            type="file"
                            accept=".json"
                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                            className="w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-500"
                            required
                        />
                        <p className="text-xs text-gray-500 mt-1">Export from VSCode Storyteller extension</p>
                    </div>

                    <button
                        type="submit"
                        disabled={status === 'uploading' || !file}
                        className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded font-medium transition"
                    >
                        {status === 'uploading' ? 'Importing...' : 'Import Playback'}
                    </button>

                    {message && (
                        <div className={`p-3 rounded text-sm ${status === 'success' ? 'bg-green-900 text-green-300' :
                            status === 'error' ? 'bg-red-900 text-red-300' :
                                'bg-gray-800 text-gray-300'
                            }`}>
                            {message}
                        </div>
                    )}
                </form>

                <div className="mt-8 text-sm text-gray-400">
                    <h3 className="font-semibold text-gray-300 mb-2">📋 How to Export from Storyteller:</h3>
                    <ol className="list-decimal list-inside space-y-1">
                        <li>Open your project in VSCode with Storyteller extension</li>
                        <li>Click "Export" in the Storyteller panel</li>
                        <li>Save the `.json` file</li>
                        <li>Upload it here with the correct book/chapter slugs</li>
                    </ol>
                </div>
            </main>
        </div>
    );
};