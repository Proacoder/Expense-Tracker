import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { expenseApi } from '../services/api';
import { formatINR, formatDate } from '../lib/format';
import StatCard from '../components/StatCard';

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    expenseApi.getAll()
      .then(setExpenses)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => {
    const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

    const byCategory = {};
    expenses.forEach((e) => {
      byCategory[e.category] = (byCategory[e.category] || 0) + Number(e.amount);
    });
    const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

    const recent = [...expenses]
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id))
      .slice(0, 5);

    return { total, topCategory, recent };
  }, [expenses]);

  if (loading) return <p className="text-slate-500">Loading...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total spent" value={formatINR(stats.total)} />
        <StatCard label="Expenses recorded" value={expenses.length} />
        <StatCard
          label="Top category"
          value={
            stats.topCategory
              ? `${stats.topCategory[0]} (${formatINR(stats.topCategory[1])})`
              : '—'
          }
        />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <h2 className="font-semibold text-slate-900">Recent expenses</h2>
          <Link to="/expenses" className="text-sm text-slate-600 hover:underline">
            View all →
          </Link>
        </div>

        {stats.recent.length === 0 ? (
          <p className="px-5 py-6 text-sm text-slate-500">No expenses yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {stats.recent.map((e) => (
              <li key={e.id} className="flex items-center justify-between px-5 py-3">
                <div>
                  <p className="text-sm font-medium text-slate-900">{e.title}</p>
                  <p className="text-xs text-slate-500">
                    {e.category} · {formatDate(e.date)}
                  </p>
                </div>
                <span className="text-sm font-semibold text-slate-900">
                  {formatINR(e.amount)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}