
"use client";

import { useState, useEffect } from "react";

export interface Expense {
  id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
}

export interface BudgetGoal {
  id: string;
  category: string;
  limitAmount: number;
  timePeriod: string;
}

const DEFAULT_EXPENSES: Expense[] = [
  { id: "1", description: "Office Maintenance", category: "Infrastructure", amount: 15000, date: "2024-03-01" },
  { id: "2", description: "Cloud Hosting Fees", category: "Technology", amount: 45000, date: "2024-03-05" },
  { id: "3", description: "Employee Salaries - Q1", category: "Salaries", amount: 250000, date: "2024-03-15" },
  { id: "4", description: "Public Awareness Campaign", category: "Marketing", amount: 35000, date: "2024-03-20" },
  { id: "5", description: "Hardware Upgrades", category: "Technology", amount: 12000, date: "2024-03-22" },
];

const DEFAULT_GOALS: BudgetGoal[] = [
  { id: "g1", category: "Technology", limitAmount: 50000, timePeriod: "Monthly" },
  { id: "g2", category: "Infrastructure", limitAmount: 20000, timePeriod: "Monthly" },
  { id: "g3", category: "Salaries", limitAmount: 300000, timePeriod: "Monthly" },
  { id: "g4", category: "Marketing", limitAmount: 30000, timePeriod: "Monthly" },
];

export function useFiscalStore() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [goals, setGoals] = useState<BudgetGoal[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedExpenses = localStorage.getItem("fw_expenses");
    const savedGoals = localStorage.getItem("fw_goals");
    
    setExpenses(savedExpenses ? JSON.parse(savedExpenses) : DEFAULT_EXPENSES);
    setGoals(savedGoals ? JSON.parse(savedGoals) : DEFAULT_GOALS);
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("fw_expenses", JSON.stringify(expenses));
      localStorage.setItem("fw_goals", JSON.stringify(goals));
    }
  }, [expenses, goals, isLoaded]);

  const addExpense = (expense: Omit<Expense, "id">) => {
    const newExpense = { ...expense, id: Math.random().toString(36).substr(2, 9) };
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
    addExpense,
    removeExpense,
    addGoal,
    removeGoal,
    isLoaded,
  };
}
