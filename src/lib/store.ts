
"use client";

import { useState, useEffect } from "react";

export interface Expense {
  id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
  isMP?: boolean;
}

export interface BudgetGoal {
  id: string;
  category: string;
  limitAmount: number;
  timePeriod: string;
}

export interface Tender {
  id: string;
  title: string;
  department: string;
  value: number;
  status: "Open" | "Awarded" | "Closed";
  date: string;
}

const DEFAULT_EXPENSES: Expense[] = [
  { id: "1", description: "Office Maintenance", category: "Infrastructure", amount: 1500000, date: "2024-03-01" },
  { id: "2", description: "Cloud Hosting Fees", category: "Technology", amount: 4500000, date: "2024-03-05" },
  { id: "3", description: "MP Salary - Hon. Maina (Gov. Employee)", category: "Salaries", amount: 1100000, date: "2024-03-15", isMP: true },
  { id: "4", description: "MP Salary - Hon. Atieno (Gov. Employee)", category: "Salaries", amount: 1100000, date: "2024-03-15", isMP: true },
  { id: "5", description: "Public Awareness Campaign", category: "Marketing", amount: 3500000, date: "2024-03-20" },
  { id: "6", description: "Hardware Upgrades", category: "Technology", amount: 1200000, date: "2024-03-22" },
];

const DEFAULT_GOALS: BudgetGoal[] = [
  { id: "g1", category: "Technology", limitAmount: 5000000, timePeriod: "Monthly" },
  { id: "g2", category: "Infrastructure", limitAmount: 2000000, timePeriod: "Monthly" },
  { id: "g3", category: "Salaries", limitAmount: 30000000, timePeriod: "Monthly" },
  { id: "g4", category: "Marketing", limitAmount: 3000000, timePeriod: "Monthly" },
];

const DEFAULT_TENDERS: Tender[] = [
  { id: "t1", title: "Rural Road Rehabilitation - Phase 1", department: "Infrastructure", value: 150000000, status: "Open", date: "2024-02-15" },
  { id: "t2", title: "Supply of Medical Equipment to County Hospitals", department: "Health", value: 45000000, status: "Awarded", date: "2024-01-20" },
  { id: "t3", title: "E-Citizen Portal Security Upgrade", department: "Technology", value: 12000000, status: "Closed", date: "2023-12-10" },
];

export function useFiscalStore() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [goals, setGoals] = useState<BudgetGoal[]>([]);
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedExpenses = localStorage.getItem("py_expenses");
    const savedGoals = localStorage.getItem("py_goals");
    const savedTenders = localStorage.getItem("py_tenders");
    
    setExpenses(savedExpenses ? JSON.parse(savedExpenses) : DEFAULT_EXPENSES);
    setGoals(savedGoals ? JSON.parse(savedGoals) : DEFAULT_GOALS);
    setTenders(savedTenders ? JSON.parse(savedTenders) : DEFAULT_TENDERS);
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("py_expenses", JSON.stringify(expenses));
      localStorage.setItem("py_goals", JSON.stringify(goals));
      localStorage.setItem("py_tenders", JSON.stringify(tenders));
    }
  }, [expenses, goals, tenders, isLoaded]);

  const addExpense = (expense: Omit<Expense, "id">) => {
    const isMP = expense.description.toLowerCase().includes("mp salary") || expense.description.toLowerCase().includes("hon.");
    const newExpense = { ...expense, id: Math.random().toString(36).substr(2, 9), isMP };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const removeExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const addGoal = (goal: Omit<BudgetGoal, "id">) => {
    const newGoal = { ...goal, id: Math.random().toString(36).substr(2, 9) };
    setGoals((prev) => [...prev, newGoal]);
  };

  const removeGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  return {
    expenses,
    goals,
    tenders,
    addExpense,
    removeExpense,
    addGoal,
    removeGoal,
    isLoaded,
  };
}
