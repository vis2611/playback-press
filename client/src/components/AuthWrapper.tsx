import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from '@clerk/clerk-react'
import { Link } from 'react-router-dom'

export const AuthHeader: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-surface-950/80 border-b border-surface-800/50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        <Link to="/" className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-xs">
            PP
          </span>
          PlaybackPress
        </Link>

        <div className="flex items-center gap-8 text-sm font-medium">

          <SignedIn>
            <Link to="/" className="text-slate-400 hover:text-white transition-colors">Browse</Link>
            <Link to="/dashboard" className="text-slate-400 hover:text-white transition-colors">My Progress</Link>

            <div className="relative group">
              <button className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                Author ▾
              </button>

              <div className="absolute right-0 mt-3 w-48 bg-surface-900 border border-surface-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right">
                <Link to="/author/create-book" className="block px-4 py-2.5 text-sm text-slate-300 hover:bg-surface-800 hover:text-white first:rounded-t-lg">
                  📚 Create Book
                </Link>
                <Link to="/author/import" className="block px-4 py-2.5 text-sm text-slate-300 hover:bg-surface-800 hover:text-white last:rounded-b-lg">
                  📥 Import Playback
                </Link>
              </div>
            </div>

            <UserButton afterSignOutUrl="/" />
          </SignedIn>

          <SignedOut>
            <div className="flex items-center gap-3">
              <SignInButton mode="modal">
                  <button className="px-5 py-2.5 text-sm font-medium rounded-lg border border-slate-700 text-slate-300 bg-surface-900/40 hover:bg-surface-800 hover:text-white hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300">
                      Sign In
                  </button>
              </SignInButton>

              <SignUpButton mode="modal">
                <button className="btn-primary px-4 py-2 text-sm">
                  Sign Up
                </button>
              </SignUpButton>
            </div>
          </SignedOut>

        </div>
      </div>
    </nav>
  )
}