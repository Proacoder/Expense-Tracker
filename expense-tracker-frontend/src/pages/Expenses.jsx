import { useEffect, useMemo, useState } from 'react';
import { expenseApi } from '../services/api';
import { formatINR, formatDate } from '../lib/format';

const CATEGORIES = ['Food', 'Transport', 'Bills', 'Shopping', 'Health', 'Other'];

// Local date as YYYY-MM-DD (toISOString() uses UTC and can give yesterday in India before 5:30 AM)
const todayString = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const EMPTY_FORM = { title: '', amount: '', category: 'Food', date: todayString() };

const inputClass =
  'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900';

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = () =>
    expenseApi
      .getAll()
      .then(setExpenses)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const visible = useMemo(
    () => expenses.filter((e) => e.title.toLowerCase().includes(search.toLowerCase())),
    [expenses, search]
  );

  const resetForm = () => {
    setForm({ ...EMPTY_FORM, date: todayString() });
    setEditingId(null);
  };

  const startEdit = (e) => {
    setEditingId(e.id);
    setError('');
    setForm({
      title: e.title,
      amount: e.amount,
      category: e.category,
      date: e.date,
    });
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setError('');

    const amount = Number(form.amount);
    if (!form.title.trim()) return setError('Title is required.');
    if (!amount || amount <= 0) return setError('Amount must be greater than zero.');
    if (!form.date) return setError('Date is required.');

    setSaving(true);
    const payload = { ...form, title: form.title.trim(), amount };

    try {
      if (editingId) await expenseApi.update(editingId, payload);
      else await expenseApi.create(payload);
      resetForm();
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await expenseApi.remove(id);
      if (editingId === id) resetForm();
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4 h-fit"
      >
        <h2 className="font-semibold text-slate-900">
          {editingId ? 'Edit expense' : 'Add expense'}
        </h2>

        <div>
          <label className="block text-sm text-slate-600 mb-1">Title</label>
          <input
            className={inputClass}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm text-slate-600 mb-1">Amount (₹)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            className={inputClass}
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm text-slate-600 mb-1">Category</label>
          <select
            className={inputClass}
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-slate-600 mb-1">Date</label>
          <input
            type="date"
            className={inputClass}
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-lg bg-slate-900 text-white py-2 text-sm font-medium hover:bg-slate-800 disabled:opacity-50"
          >
            {saving ? 'Saving...' : editingId ? 'Update' : 'Add'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* List */}
      <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="p-4 border-b border-slate-200">
          <input
            placeholder="Search by title..."
            className={inputClass}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="p-5 text-sm text-slate-500">Loading...</p>
        ) : visible.length === 0 ? (
          <p className="p-5 text-sm text-slate-500">No expenses found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-medium">Title</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium text-right">Amount</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visible.map((e) => (
                  <tr key={e.id} className={editingId === e.id ? 'bg-slate-50' : ''}>
                    <td className="px-4 py-3 font-medium text-slate-900">{e.title}</td>
                    <td className="px-4 py-3 text-slate-600">{e.category}</td>
                    <td className="px-4 py-3 text-slate-600">{formatDate(e.date)}</td>
                    <td className="px-4 py-3 text-right font-semibold">{formatINR(e.amount)}</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        onClick={() => startEdit(e)}
                        className="text-slate-600 hover:underline mr-3"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(e.id)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}