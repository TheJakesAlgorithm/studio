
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
  { id: "1", description: "City Hall Maintenance", category: "Infrastructure", amount: 2500000, date: "2024-03-01" },
  { id: "2", description: "Nairobi Revenue System Support", category: "Technology", amount: 5500000, date: "2024-03-05" },
  { id: "3", description: "MCA Salary - Hon. Sakaja (Gov. Employee)", category: "Salaries", amount: 1200000, date: "2024-03-15", isMP: true },
  { id: "4", description: "MCA Salary - Hon. Passaris (Gov. Employee)", category: "Salaries", amount: 1200000, date: "2024-03-15", isMP: true },
  { id: "5", description: "Kanjo Inspectorate Uniforms", category: "Security", amount: 4500000, date: "2024-03-20" },
  { id: "6", description: "Dandora Dumpsite Management", category: "Environment", amount: 8200000, date: "2024-03-22" },
];

const DEFAULT_GOALS: BudgetGoal[] = [
  { id: "g1", category: "Technology", limitAmount: 10000000, timePeriod: "Monthly" },
  { id: "g2", category: "Infrastructure", limitAmount: 50000000, timePeriod: "Monthly" },
  { id: "g3", category: "Salaries", limitAmount: 150000000, timePeriod: "Monthly" },
  { id: "g4", category: "Environment", limitAmount: 20000000, timePeriod: "Monthly" },
];

const DEFAULT_TENDERS: Tender[] = [
  { id: "t1", title: "Nairobi Expressway Lighting Maintenance", department: "Infrastructure", value: 75000000, status: "Open", date: "2024-02-15" },
  { id: "t2", title: "Supply of Waste Collection Trucks", department: "Environment", value: 120000000, status: "Awarded", date: "2024-01-20" },
  { id: "t3", title: "City Hall Digital Archive Project", department: "Technology", value: 15000000, status: "Closed", date: "2023-12-10" },
];

export function useFiscalStore() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [goals, setGoals] = useState<BudgetGoal[]>([]);
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedExpenses = localStorage.getItem("py_nairobi_expenses");
    const savedGoals = localStorage.getItem("py_nairobi_goals");
    const savedTenders = localStorage.getItem("py_nairobi_tenders");
    
    setExpenses(savedExpenses ? JSON.parse(savedExpenses) : DEFAULT_EXPENSES);
    setGoals(savedGoals ? JSON.parse(savedGoals) : DEFAULT_GOALS);
    setTenders(savedTenders ? JSON.parse(savedTenders) : DEFAULT_TENDERS);
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("py_nairobi_expenses", JSON.stringify(expenses));
      localStorage.setItem("py_nairobi_goals", JSON.stringify(goals));
      localStorage.setItem("py_nairobi_tenders", JSON.stringify(tenders));
    }
  }, [expenses, goals, tenders, isLoaded]);

  const addExpense = (expense: Omit<Expense, "id">) => {
    const isMP = expense.description.toLowerCase().includes("mca salary") || 
                 expense.description.toLowerCase().includes("mp salary") || 
                 expense.description.toLowerCase().includes("hon.");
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
