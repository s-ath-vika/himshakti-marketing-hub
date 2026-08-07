import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './ui';

export default function Navbar({ theme, setTheme, authState, onLogout }) {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-slate-200 dark:bg-slate-900 dark:border-slate-800 sticky top-0 z-50 backdrop-blur-md bg-white/90 dark:bg-slate-900/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-16">

          <div className="flex items-center gap-8">
            <Link
              to="/"
              className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-2"
            >
              <span className="text-emerald-500 font-extrabold text-2xl">⚡</span>
              ShaktiScribe
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className="text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
              >
                Home
              </Link>

              <Link
                to="/about"
                className="text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
              >
                About App
              </Link>

              <Link
                to="/contact"
                className="text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
              >
                Contact
              </Link>

              <Link
                to="/dashboard"
                className="text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
              >
                Dashboard
              </Link>

              <Link
                to="/history"
                className="text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
              >
                Saved Logs
              </Link>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500/50 transition-all cursor-pointer group"
              title="Toggle Layout Theme State"
            >
              <div className={`w-8 h-4 rounded-full p-0.5 transition-colors duration-300 flex items-center ${theme === 'dark' ? 'bg-emerald-500' : 'bg-slate-300'}`}>
                <div className={`w-3 h-3 rounded-full bg-white shadow-sm transition-transform duration-300 transform ${theme === 'dark' ? 'translate-x-4' : 'translate-x-0'}`} />
              </div>

              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 select-none">
                {theme === 'dark' ? '☀️Light' : '🌙Dark'}
              </span>
            </button>

            {/* Desktop Auth Button */}
            <div className="hidden md:flex items-center gap-3">
              {authState && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <span>👤</span>
                  <span>@{authState.username || authState.fullName || 'Operator'}</span>
                </span>
              )}
              {authState ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onLogout();
                    navigate('/login');
                  }}
                  className="text-xs font-bold uppercase tracking-wider border-slate-200 text-red-500 hover:bg-red-50 dark:border-slate-700 dark:hover:bg-red-950/20"
                >
                  🚪 Logout Staff
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('/login')}
                  className="text-xs font-bold uppercase tracking-wider shadow-sm"
                >
                  🔑 Login Portal
                </Button>
              )}
            </div>

            {/* Hamburger */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-slate-700 dark:text-white text-xl"
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>

          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 dark:border-slate-800">

            <div className="flex flex-col gap-4">

              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
              >
                Home
              </Link>

              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
              >
                About App
              </Link>

              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
              >
                Contact
              </Link>

              <Link
                to="/dashboard"
                onClick={() => setIsMenuOpen(false)}
                className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
              >
                Dashboard
              </Link>

              <Link
                to="/history"
                onClick={() => setIsMenuOpen(false)}
                className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
              >
                Saved Logs
              </Link>

              <div className="pt-2 space-y-2">
                {authState && (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    <span>👤</span>
                    <span>@{authState.username || authState.fullName || 'Operator'}</span>
                  </div>
                )}
                {authState ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onLogout();
                      navigate('/login');
                    }}
                    className="w-full text-xs font-bold uppercase tracking-wider border-slate-200 text-red-500 hover:bg-red-50 dark:border-slate-700 dark:hover:bg-red-950/20"
                  >
                    🚪 Logout Staff
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setIsMenuOpen(false);
                      navigate('/login');
                    }}
                    className="w-full text-xs font-bold uppercase tracking-wider"
                  >
                    🔑 Login Portal
                  </Button>
                )}
              </div>

            </div>
          </div>
        )}

      </div>
    </nav>
  );
}