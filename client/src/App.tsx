import { Routes, Route, useParams } from 'react-router-dom';

import { PlaybackViewer } from './components/PlaybackViewer';
import { Dashboard } from './pages/Dashboard';
import { BookList } from './pages/BookList';
import { BookDetail } from './pages/BookDetail';
import { ImportPage } from './pages/Author/ImportPage';
import { ChapterDetail } from './pages/ChapterDetail';
import { CreateBook } from './pages/Author/CreateBook';
import { CreateChapter } from './pages/Author/CreateChapter';
import { Home } from './pages/home';

import { useProgressSync } from './hooks/useProgressSync';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Browse */}
        <Route path="/browse" element={<BookList />} />

        {/* Book */}
        <Route path="/book/:slug" element={<BookDetail />} />

        {/* Chapter */}
        <Route
          path="/book/:bookSlug/chapter/:chapterSlug"
          element={<ChapterDetail />}
        />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Author */}
        <Route path="/author/create-book" element={<CreateBook />} />
        <Route
          path="/author/create-chapter/:bookSlug"
          element={<CreateChapter />}
        />
        <Route path="/author/import" element={<ImportPage />} />

        {/* Playback */}
        <Route path="/playback/:slug" element={<PlaybackPage />} />

        {/* Fallback route */}
        <Route path="*" element={<div>404 - Page Not Found</div>} />
      </Routes>
    </div>
  );
}

function PlaybackPage() {
  const params = useParams();
  const slug = params.slug ?? 'hello-world-tutorial';

  useProgressSync(slug);

  return <PlaybackViewer slug={slug} />;
}

export default App;