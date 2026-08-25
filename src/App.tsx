import "./App.css";
import { ListHolder } from "./components/ListHolder";
import { BalanceSummary } from "./components/BalanceSummary";
import { data } from "./constants/data";
import { useState } from "react";
import { useEffect } from "react";

function App() {
  const [transactions, setTransactions] = useState<typeof data>([]);
  const [selectedMonth, setSelectedMonth] = useState("2026-08");
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/transactions")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load transactions");
        return response.json() as Promise<typeof data>;
      })
      .then(setTransactions)
      .catch(() => {
        setTransactions(data);
        setLoadError("JSON Server is unavailable. Showing sample data.");
      });
  }, []);

  const monthData = transactions.filter((item) => item.date.slice(0, 7) === selectedMonth);
  const addTransaction = (transaction: Omit<typeof data[number], "id">) => {
    fetch("http://localhost:3001/transactions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(transaction) })
      .then((response) => response.json() as Promise<typeof data[number]>)
      .then((created) => setTransactions((current) => [...current, created]));
  };
  const deleteTransaction = (id: string) => {
    fetch(`http://localhost:3001/transactions/${id}`, { method: "DELETE" })
      .then(() => setTransactions((current) => current.filter((item) => item.id !== id)));
  };

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 px-4 py-6">
        <div><p className="text-xs font-semibold uppercase tracking-widest text-emerald-600">Personal finance</p><h1 className="mt-1 text-3xl font-bold text-slate-900">Budget Tracker</h1></div>
        <label className="text-sm font-medium text-slate-600">Month <input type="month" value={selectedMonth} onChange={(event) => setSelectedMonth(event.target.value)} className="ml-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900" /></label>
      </header>
      {loadError && <p className="px-4 pt-4 text-sm text-amber-700">{loadError}</p>}

      <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-3 lg:gap-8">
        <ListHolder listType="INCOME" data={monthData} selectedMonth={selectedMonth} onAdd={addTransaction} onDelete={deleteTransaction} />
        <ListHolder listType="EXPENSE" data={monthData} selectedMonth={selectedMonth} onAdd={addTransaction} onDelete={deleteTransaction} />
        <BalanceSummary data={monthData} />
      </div>
    </>
  );
}

export default App;
