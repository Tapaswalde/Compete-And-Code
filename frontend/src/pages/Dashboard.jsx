import { useEffect, useState } from 'react';
import {
  Swords,
  Trophy,
  Target,
  Flame,
  Award,
  TrendingUp,
  History,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';
import StatCard from '../components/StatCard';
import Leaderboard from '../components/Leaderboard';
import { useWebSocket } from '../context/WebSocketContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const {onlineCount,connected}=useWebSocket();
  useEffect(() => {
    let active = true;

    const loadDashboardData = async () => {
      try {
        // Fetch stats and match history concurrently
        const [statsData, historyData] = await Promise.all([
          userService.getMyStats(),
          userService.getMyMatchHistory(10),
        ]);
        if (active) {
          setStats(statsData);
          setMatches(historyData);
        }
      } catch (err) {
        if (active) {
          setError('Unable to load dashboard statistics.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadDashboardData();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center text-slate-400">
        <Loader2 className="w-6 h-6 animate-spin text-orange-500 mr-2" />
        <span>Loading command center...</span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {error && (
        <div className="flex items-center gap-2 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Hero Competition Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-orange-950/30 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-mono">
              Global Rank #{stats?.global_rank ?? '-'}
            </span>
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
              <span className={`w-2 h-2 rounded-full ${connected ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              {onlineCount} {onlineCount === 1 ? 'Player' : 'Players'} Online
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100">
            Ready to battle, <span className="text-orange-400">{user.username}</span>?
          </h1>
          <p className="text-sm text-slate-400 max-w-xl">
            Queue up for a 1v1 real-time coding &amp; debugging match. Solve faster than your
            opponent to earn rating points and climb the leaderboard.
          </p>
        </div>

        <button
          onClick={() => alert('Matchmaking queue unlocks in Phase 7!')}
          className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-base shadow-lg shadow-orange-500/25 transition cursor-pointer shrink-0"
        >
          <Swords className="w-5 h-5" />
          <span>Compete Now</span>
        </button>
      </div>

      {/* Statistics Grid */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Current Rating"
            value={stats.rating}
            subtitle={`Global Rank #${stats.global_rank}`}
            icon={Trophy}
            accent="orange"
          />
          <StatCard
            title="Win Rate"
            value={`${stats.win_percentage}%`}
            subtitle={`${stats.wins}W / ${stats.losses}L / ${stats.draws}D`}
            icon={TrendingUp}
            accent="emerald"
          />
          <StatCard
            title="Total Matches"
            value={stats.total_matches}
            subtitle={`Highest Score: ${stats.highest_score}`}
            icon={Target}
            accent="blue"
          />
          <StatCard
            title="Career Points"
            value={stats.total_points}
            subtitle="Cumulative match score"
            icon={Flame}
            accent="amber"
          />
        </div>
      )}

      {/* Main Content Grid: Match History + Global Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Match History */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-800 flex items-center gap-2.5">
            <History className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-bold text-slate-100">Recent Matches</h2>
          </div>

          {matches.length === 0 ? (
            <div className="p-8 text-center space-y-2 my-auto">
              <Award className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="text-sm font-medium text-slate-300">No completed matches yet</p>
              <p className="text-xs text-slate-500">
                Click &ldquo;Compete Now&rdquo; to play your first ranked duel!
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-800/70">
              {matches.map((m) => {
                const badgeStyle =
                  m.outcome === 'win'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : m.outcome === 'loss'
                    ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                    : 'bg-slate-800 text-slate-300 border-slate-700';

                return (
                  <div key={m.match_id} className="p-4 flex items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded border ${badgeStyle}`}
                        >
                          {m.outcome}
                        </span>
                        <span className="text-sm font-semibold text-slate-200">
                          vs. {m.opponent_username}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-mono">
                        Score: {m.user_score} – {m.opponent_score} •{' '}
                        {(m.selected_language || 'N/A').toUpperCase()}
                      </p>
                    </div>

                    <span
                      className={`text-sm font-mono font-bold ${
                        m.rating_change >= 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {m.rating_change >= 0 ? `+${m.rating_change}` : m.rating_change}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Global Leaderboard */}
        <div className="lg:col-span-7">
          <Leaderboard />
        </div>
      </div>
    </div>
  );
}