import { useEffect, useState } from 'react';
import { Terminal, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import api from './services/api';

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await api.get('/health');
        setHealth(response.data);
      } catch (err) {
        setError(err.message || 'Failed to connect to backend');
      } finally {
        setLoading(false);
      }
    };

    checkBackend();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-orange-500/10 border border-orange-500/30 rounded-lg text-orange-400">
            <Terminal className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Compete &amp; Code</h1>
            <p className="text-xs text-slate-400">System Initialization Check</p>
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-lg p-4">
          {loading && (
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Loader2 className="w-4 h-4 animate-spin text-orange-400" />
              <span>Connecting to FastAPI backend...</span>
            </div>
          )}

          {health && (
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>Backend Online</span>
              </div>
              <div className="text-xs text-slate-400 font-mono space-y-1 pt-1 border-t border-slate-800">
                <p>Service: {health.service}</p>
                <p>Status: {health.status}</p>
                <p>Environment: {health.environment}</p>
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 text-rose-400 text-sm">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;