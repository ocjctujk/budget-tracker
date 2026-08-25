import type { DATA, TransactionCategory } from "../constants/data";

interface ListHolderProps {
  listType: "EXPENSE" | "INCOME";
  data: DATA[];
  onAdd: (transaction: Omit<DATA, "id">) => void;
  onDelete: (id: string) => void;
  selectedMonth: string;
}

const incomeCategories: { value: TransactionCategory; label: string }[] = [
  { value: "SALARY", label: "Salary" },
  { value: "FREELANCE", label: "Freelance" },
  { value: "OTHER_INCOME", label: "Other income" },
];

const expenseCategories: { value: TransactionCategory; label: string }[] = [
  { value: "FOOD", label: "Food" },
  { value: "RENT", label: "Rent" },
  { value: "UTILITIES", label: "Utilities" },
  { value: "GROCERIES", label: "Groceries" },
  { value: "TRANSPORT", label: "Transport" },
  { value: "ENTERTAINMENT", label: "Entertainment" },
  { value: "SAVINGS", label: "Savings" },
  { value: "OTHER_EXPENSE", label: "Other expense" },
];

const categoryLabel = (category: TransactionCategory) =>
  [...incomeCategories, ...expenseCategories].find(
    (item) => item.value === category,
  )?.label ?? category;

export const ListHolder = ({
  listType,
  data,
  onAdd,
  onDelete,
  selectedMonth,
}: ListHolderProps) => {
  const isExpense = listType === "EXPENSE";
  const categories = isExpense ? expenseCategories : incomeCategories;

  const filteredData = data.filter((item) => item.type === listType);

  return (
    <section
      className={`overflow-hidden rounded-xl border ${
        isExpense ? "border-red-200 bg-red-50" : "border-green-200 bg-green-50"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <h2
            className={`text-lg font-semibold ${
              isExpense ? "text-red-800" : "text-green-800"
            }`}
          >
            {isExpense ? "Expenses" : "Income"}
          </h2>

          <p className="text-sm text-gray-500">
            {filteredData.length} transaction
            {filteredData.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Add transaction */}
      <form
        className="grid gap-2 border-y border-gray-200 bg-white p-3 sm:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const formData = new FormData(form);
          const name = String(formData.get("name") ?? "").trim();
          const amount = Number(formData.get("amount"));
          const category = formData.get("category") as TransactionCategory;
          const date = String(formData.get("date") ?? "");
          if (
            !name ||
            !Number.isFinite(amount) ||
            amount <= 0 ||
            !category ||
            !date
          )
            return;
          onAdd({ name, amount, category, type: listType, date });
          form.reset();
        }}
      >
        <input
          name="name"
          type="text"
          placeholder={isExpense ? "Expense name" : "Income name"}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:col-span-2"
        />

        <input
          name="amount"
          type="number"
          placeholder="Amount"
          min="0"
          step="0.01"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <select
          name="Headline"
          id="Headline"
          defaultValue={categories[0].value}
          className="mt-0.5 w-full rounded-lg border border-gray-300 bg-white placeholder-black  sm:text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          {categories.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>

        <input
          name="date"
          type="date"
          defaultValue={`${selectedMonth}-25`}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <button
          type="submit"
          className={`rounded-lg px-4 py-2 text-sm font-medium text-white transition sm:col-span-2 ${
            isExpense
              ? "bg-red-600 hover:bg-red-700"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          Add
        </button>
      </form>

      {/* Table */}
      <div className="overflow-x-auto bg-white">
        <table className="min-w-full text-sm">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr className="text-left text-gray-600">
              <th className="px-4 py-3 font-medium">
                {isExpense ? "Expense" : "Income"}
              </th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 text-right font-medium">Amount</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                  No {isExpense ? "expenses" : "income"} yet.
                </td>
              </tr>
            ) : (
              filteredData.map((item) => (
                <tr key={item.id} className="transition hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {item.name}
                  </td>

                  <td className="px-4 py-3 text-gray-600">
                    {categoryLabel(item.category)}
                  </td>

                  <td
                    className={`px-4 py-3 text-right font-medium ${
                      isExpense ? "text-red-600" : "text-green-600"
                    }`}
                  >
                    {new Intl.NumberFormat("en-CA", {
                      style: "currency",
                      currency: "CAD",
                    }).format(item.amount)}
                  </td>

                  <td className="px-4 py-3 text-gray-600">
                    {new Intl.DateTimeFormat("en-CA", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    }).format(new Date(`${item.date}T00:00:00`))}
                  </td>

                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      className="text-sm font-medium text-gray-500 hover:text-red-600"
                      onClick={() => onDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
