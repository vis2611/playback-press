import { useAuth, SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';

export const AuthHeader: React.FC = () => {
  return (
    <div className="flex items-center justify-between px-6 py-3 bg-gray-900 border-b border-gray-800">
      {/* Logo - Links to Home */}
      <Link to="/" className="text-xl font-bold text-blue-400 hover:text-blue-300 transition">
        PlaybackPress
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-6">
        <SignedIn>
          <Link to="/" className="text-sm text-gray-300 hover:text-white">Browse</Link>
          <Link to="/dashboard" className="text-sm text-gray-300 hover:text-white">My Progress</Link>

          {/* Author Menu */}
          <div className="relative group">
            <button className="text-sm text-gray-300 hover:text-white flex items-center gap-1">
              Author <span>▼</span>
            </button>
            <div className="absolute right-0 mt-2 w-56 bg-gray-800 rounded-lg shadow-lg border border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition z-50">
              <Link
                to="/author/create-book"
                className="block px-4 py-3 text-sm text-gray-300 hover:bg-gray-700 rounded-t-lg border-b border-gray-700"
              >
                📚 Create New Book
              </Link>
              <Link
                to="/author/import"
                className="block px-4 py-3 text-sm text-gray-300 hover:bg-gray-700"
              >
                📥 Import Playback
              </Link>
            </div>
          </div>

          <UserButton afterSignOutUrl="/" />
        </SignedIn>

        <SignedOut>
          <SignInButton mode="modal">
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded text-sm text-white transition">
              Sign In
            </button>
          </SignInButton>
        </SignedOut>
      </div>
    </div>
  );
};