import { useEffect, useState } from 'react';
import { Trophy, ArrowUpDown, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { userService } from '../services/userService';
import { useAuth } from '../context/AuthContext';

export default function Leaderboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('rating');
  const [order, setOrder] = useState('desc');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchLeaderboard = async () => {
      setLoading(true);
      try {
        const result = await userService.getLeaderboard({ page, pageSize: 10, sortBy, order });
        if (active) setData(result);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchLeaderboard();
    return () => {
      active = false;
    };
  }, [page, sortBy, order]);

  const toggleSort = (field) => {
    if (sortBy === field) {
      setOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortBy(field);
      setOrder('desc');
    }
    setPage(1);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Trophy className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-bold text-slate-100">Global Leaderboard</h2>
        </div>
        {data && (
          <span className="text-xs text-slate-400 font-mono">
            {data.total} {data.total === 1 ? 'Competitor' : 'Competitors'}
          </span>
        )}
      </div>

      {loading ? (
        <div className="p-10 flex justify-center text-slate-400">
          <Loader2 className="w-6 h-6 animate-spin text-orange-500" />
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400 bg-slate-950/50">
                  <th className="py-3.5 px-4">Rank</th>
                  <th className="py-3.5 px-4">Player</th>
                  <th className="py-3.5 px-4">
                    <button
                      onClick={() => toggleSort('rating')}
                      className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
                    >
                      <span>Rating</span>
                      <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4">
                    <button
                      onClick={() => toggleSort('wins')}
                      className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
                    >
                      <span>Wins</span>
                      <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4">
                    <button
                      onClick={() => toggleSort('total_matches')}
                      className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
                    >
                      <span>Matches</span>
                      <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4">Win %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-sm">
                {data?.items.map((entry) => {
                  const isMe = entry.user_id === user?.id;
                  return (
                    <tr
                      key={entry.user_id}
                      className={isMe ? 'bg-orange-500/10' : 'hover:bg-slate-800/40 transition'}
                    >
                      <td className="py-3 px-4 font-mono font-semibold text-slate-300">
                        #{entry.rank}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-100">
                        {entry.username}
                        {isMe && (
                          <span className="ml-2 text-[10px] uppercase px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-300 border border-orange-500/30">
                            You
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono font-semibold text-orange-400">
                        {entry.rating}
                      </td>
                      <td className="py-3 px-4 font-mono text-emerald-400">{entry.wins}</td>
                      <td className="py-3 px-4 font-mono text-slate-300">{entry.total_matches}</td>
                      <td className="py-3 px-4 font-mono text-slate-300">{entry.win_percentage}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {data && data.total_pages > 1 && (
            <div className="p-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>
                Page {data.page} of {data.total_pages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  disabled={page >= data.total_pages}
                  onClick={() => setPage((p) => p + 1)}
                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}