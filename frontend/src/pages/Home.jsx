import { Link } from 'react-router-dom';
import { Swords, Code2, Zap, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-slate-100 flex flex-col justify-between">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-medium">
            <Swords className="w-3.5 h-3.5" />
            <span>Real-Time 1v1 Competitive Coding &amp; Debugging Arena</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            Write Faster. Debug Smarter.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">
              Climb the Ranks.
            </span>
          </h1>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Match against live opponents in Python, C++, or Java. Solve algorithmic and debugging
            challenges under pressure with isolated sandbox execution and Elo matchmaking.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              to={user ? '/dashboard' : '/register'}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg shadow-orange-500/20 transition"
            >
              <span>{user ? 'Enter Dashboard' : 'Create Free Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {!user && (
              <Link
                to="/login"
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold transition"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>

        {/* How It Works */}
        <div className="grid md:grid-cols-3 gap-6 mt-20">
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">1. Instant Matchmaking</h3>
            <p className="text-sm text-slate-400">
              Enter the live queue, get paired with an active opponent, and lock in Python, C++, or Java.
            </p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Code2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">2. Code &amp; Debug</h3>
            <p className="text-sm text-slate-400">
              Battle across identical coding and bug-hunting problems in a Monaco editor with live test feedback.
            </p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">3. Fair Elo Progression</h3>
            <p className="text-sm text-slate-400">
              Sandboxed evaluation, anti-cheat monitoring, and dynamic Elo ratings reward true skill.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}