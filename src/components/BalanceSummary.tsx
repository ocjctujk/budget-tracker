import type { DATA } from "../constants/data";
import { currencyFormatter } from "../helpers/formatter";

interface BalanceSummaryProps {
  data: DATA[];
}

const goalLabels = [
  { key: "needs", label: "Needs", color: "bg-amber-500" },
  { key: "wants", label: "Wants", color: "bg-sky-500" },
  { key: "savings", label: "Savings", color: "bg-emerald-500" },
] as const;

export const BalanceSummary = ({ data }: BalanceSummaryProps) => {
  const income = data.filter((item) => item.type === "INCOME").reduce((sum, item) => sum + item.amount, 0);
  const expense = data.filter((item) => item.type === "EXPENSE").reduce((sum, item) => sum + item.amount, 0);
  const actual = {
    needs: data.filter((item) => ["RENT", "UTILITIES", "GROCERIES"].includes(item.category)).reduce((sum, item) => sum + item.amount, 0),
    wants: data.filter((item) => ["FOOD", "TRANSPORT", "ENTERTAINMENT", "OTHER_EXPENSE"].includes(item.category)).reduce((sum, item) => sum + item.amount, 0),
    savings: Math.max(0, income - expense),
  };
  const goals = { needs: income * 0.5, wants    : income * 0.3, savings: income * 0.2 };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Monthly overview</p>
        <h2 className="mt-1 text-2xl font-semibold text-slate-900">Balance</h2>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Metric label="Total income" value={income} tone="text-emerald-600" />
        <Metric label="Total expense" value={expense} tone="text-rose-600" />
      </div>
      <div className="my-5 border-t border-slate-100" />
      <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
        <span>Goals vs actual</span><span>CAD</span>
      </div>
      <div className="space-y-4">
        {goalLabels.map(({ key, label, color }) => (
          <div key={key}>
            <div className="mb-1 flex justify-between text-sm"><span className="font-medium text-slate-700">{label}</span><span className="text-slate-500">{currencyFormatter.format(actual[key])} / {currencyFormatter.format(goals[key])}</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className={`h-full ${color}`} style={{ width: `${Math.min(100, goals[key] ? (actual[key] / goals[key]) * 100 : 0)}%` }} /></div>
          </div>
        ))}
      </div>
      <p className="mt-5 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-500">Goals use a 50 / 30 / 20 split of monthly income.</p>
    </section>
  );
};

const Metric = ({ label, value, tone }: { label: string; value: number; tone: string }) => (
  <div className="rounded-lg bg-slate-50 p-3"><p className="text-xs text-slate-500">{label}</p><p className={`mt-1 text-lg font-semibold ${tone}`}>{currencyFormatter.format(value)}</p></div>
);