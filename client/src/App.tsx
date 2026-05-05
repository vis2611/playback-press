import { Routes, Route, Navigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { PlaybackViewer } from './components/PlaybackViewer';
import { Dashboard } from './pages/Dashboard';
import { BookList } from './pages/BookList'; // ← New
import { BookDetail } from './pages/BookDetail'; // ← New
import { ImportPage } from './pages/Author/ImportPage';
import { AuthHeader } from './components/AuthWrapper';
import { useProgressSync } from './hooks/useProgressSync';
import { ChapterDetail } from './pages/ChapterDetail';
import { CreateBook } from './pages/Author/CreateBook';
import { CreateChapter } from './pages/Author/CreateChapter';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* <AuthHeader /> */}
      <Routes>
        {/* Home: Book List */}
        <Route path="/" element={<BookList />} />

        {/* Book Detail */}
        <Route path="/book/:slug" element={<BookDetail />} />

        <Route
          path="/book/:bookSlug/chapter/:chapterSlug"
          element={<ChapterDetail />}
        />

        {/* Other routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/author/create-book" element={<CreateBook />} />
        <Route path="/author/create-chapter/:bookSlug" element={<CreateChapter />} />
        <Route path="/author/import" element={<ImportPage />} />
        <Route path="/playback/:slug" element={<PlaybackPage />} />
      </Routes>
    </div>
  );
}

function PlaybackPage() {
  const { slug = 'hello-world-tutorial' } = useParams<{ slug: string }>();
  useProgressSync(slug);
  return <PlaybackViewer slug={slug} />;
}

export default App;