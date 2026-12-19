import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client.js';
import ApplicationCard from '../components/ApplicationCard.jsx';

const STAT_CARDS = [
  { key: 'total', label: 'Total Applications', accent: 'text-slate-900' },
  { key: 'Applied', label: 'Applied', accent: 'text-slate-700' },
  { key: 'Assessment', label: 'Assessments', accent: 'text-amber-600' },
  { key: 'Interview', label: 'Interviews', accent: 'text-blue-600' },
  { key: 'Selected', label: 'Selected', accent: 'text-emerald-600' },
  { key: 'Rejected', label: 'Rejected', accent: 'text-rose-600' },
];

const CHART_STATUSES = [
  { key: 'Applied', label: 'Applied', bar: 'bg-slate-400' },
  { key: 'Assessment', label: 'Assessments', bar: 'bg-amber-400' },
  { key: 'Interview', label: 'Interviews', bar: 'bg-blue-500' },
  { key: 'Selected', label: 'Selected', bar: 'bg-emerald-500' },
  { key: 'Rejected', label: 'Rejected', bar: 'bg-rose-400' },
];

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, byStatus: {} });
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, appsRes] = await Promise.all([
        api.get('/applications/stats'),
        api.get('/applications', { params: { limit: 4 } }),
      ]);
      setStats({
        total: statsRes.data?.total ?? 0,
        byStatus: statsRes.data?.byStatus ?? {},
      });
      setRecent(appsRes.data?.applications ?? []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 animate-pulse rounded bg-slate-200" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
          {STAT_CARDS.map((card) => (
            <div key={card.key} className="h-24 animate-pulse rounded-xl bg-slate-200" />
          ))}
        </div>
        <div className="h-56 animate-pulse rounded-xl bg-slate-200" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
        <p className="text-sm font-medium text-rose-700">{error}</p>
        <button
          type="button"
          onClick={fetchDashboard}
          className="mt-4 rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
        >
          Retry
        </button>
      </div>
    );
  }

  const total = stats.total;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500">Overview of your job application pipeline</p>
        </div>
        <Link
          to="/applications"
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Manage Applications
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {STAT_CARDS.map((card) => {
          const value =
            card.key === 'total' ? total : stats.byStatus[card.key] ?? 0;
          return (
            <div
              key={card.key}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <p className="text-xs font-medium text-slate-500">{card.label}</p>
              <p className={`mt-2 text-2xl font-semibold ${card.accent}`}>{value}</p>
            </div>
          );
        })}
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Status Distribution</h2>
        <p className="mt-1 text-sm text-slate-500">Breakdown of your applications by stage</p>

        {total === 0 ? (
          <p className="mt-6 text-sm text-slate-500">
            Add applications to see your status distribution.
          </p>
        ) : (
          <div className="mt-6 space-y-4">
            {CHART_STATUSES.map(({ key, label, bar }) => {
              const count = stats.byStatus[key] ?? 0;
              const pct = total > 0 ? Math.round((count / total) * 100) : 0;
              return (
                <div key={key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{label}</span>
                    <span className="text-slate-500">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all ${bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Recent Applications</h2>
          <Link to="/applications" className="text-sm font-medium text-emerald-700 hover:underline">
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-sm text-slate-500">No applications yet.</p>
            <Link
              to="/applications"
              className="mt-3 inline-block text-sm font-medium text-emerald-700 hover:underline"
            >
              Add your first application
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {recent.map((app) => (
              <ApplicationCard key={app._id} application={app} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
