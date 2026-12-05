import { Link, useNavigate } from 'react-router-dom';
import { Terminal, LogOut, Trophy, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWebSocket } from '../context/WebSocketContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { connected, onlineCount } = useWebSocket();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-900/80 backdrop-blur border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2.5">
          <div className="p-2 bg-orange-500/10 border border-orange-500/30 rounded-lg text-orange-400">
            <Terminal className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-100">
            Compete <span className="text-orange-500">&amp;</span> Code
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <div
                title={connected ? 'Real-time server connected' : 'Reconnecting...'}
                className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950 border border-slate-800 text-xs"
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    connected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                  }`}
                />
                <span className="text-slate-300 font-mono">{onlineCount} Online</span>
              </div>

              <Link
                to="/dashboard"
                className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition"
              >
                <LayoutDashboard className="w-4 h-4 text-orange-400" />
                <span>Dashboard</span>
              </Link>

              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs">
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-semibold text-slate-200">{user.username}</span>
                <span className="text-orange-400 font-mono">({user.rating})</span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 hover:text-rose-300 text-slate-300 border border-slate-700 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-slate-300 hover:text-white transition"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="text-sm font-semibold px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white transition"
              >
                Start Competing
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}