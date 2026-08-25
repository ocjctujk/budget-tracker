export interface DATA {
  id: string;
  name: string;
  date: string;
  amount: number;
  type: "EXPENSE" | "INCOME";
  category: TransactionCategory;
}

export type TransactionCategory =
  | "SALARY"
  | "FREELANCE"
  | "OTHER_INCOME"
  | "FOOD"
  | "RENT"
  | "UTILITIES"
  | "GROCERIES"
  | "TRANSPORT"
  | "ENTERTAINMENT"
  | "SAVINGS"
  | "OTHER_EXPENSE";

export const data: DATA[] = [
  {
    id: "1",
    name: "Grocery Shopping",
    date: "2026-08-20",
    amount: 125.5,
    type: "EXPENSE",
    category: "GROCERIES",
  },
  {
    id: "2",
    name: "Salary",
    date: "2026-08-01",
    amount: 3500,
    type: "INCOME",
    category: "SALARY",
  },
  {
    id: "3",
    name: "Electricity Bill",
    date: "2026-08-15",
    amount: 85.75,
    type: "EXPENSE",
    category: "UTILITIES",
  },
  {
    id: "4",
    name: "Freelance Work",
    date: "2026-08-18",
    amount: 750,
    type: "INCOME",
    category: "FREELANCE",
  },
  {
    id: "5",
    name: "Restaurant",
    date: "2026-08-22",
    amount: 64.25,
    type: "EXPENSE",
    category: "FOOD",
  },
];
