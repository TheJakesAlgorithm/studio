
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

export interface Constituency {
  id: string;
  name: string;
  mca: string;
  population: string;
  recentProject: string;
  allocation: number;
}

const NAIROBI_CONSTITUENCIES: Constituency[] = [
  { id: "westlands", name: "Westlands", mca: "Hon. Tim Wanyonyi", population: "208,895", recentProject: "Waiyaki Way Drainage", allocation: 45000000 },
  { id: "dagoretti-n", name: "Dagoretti North", mca: "Hon. Beatrice Elachi", population: "181,365", recentProject: "Kawangware Market Upgrade", allocation: 32000000 },
  { id: "dagoretti-s", name: "Dagoretti South", mca: "Hon. John Kiarie", population: "178,697", recentProject: "Riruta Health Center", allocation: 28000000 },
  { id: "langata", name: "Lang'ata", mca: "Hon. Phelix Odiwuor", population: "197,489", recentProject: "Wilson Airport Access Road", allocation: 39000000 },
  { id: "kibra", name: "Kibra", mca: "Hon. Peter Orero", population: "185,777", recentProject: "Kibera High Street Paving", allocation: 41000000 },
  { id: "roysambu", name: "Roysambu", mca: "Hon. Augustine Kamande", population: "210,863", recentProject: "Zimmerman Sewerage", allocation: 35000000 },
  { id: "kasarani", name: "Kasarani", mca: "Hon. Ronald Karauri", population: "269,654", recentProject: "Mwiki Road Rehabilitation", allocation: 52000000 },
  { id: "ruaraka", name: "Ruaraka", mca: "Hon. Tom Kajwang", population: "192,620", recentProject: "Baba Dogo Industrial Park", allocation: 30000000 },
  { id: "embakasi-s", name: "Embakasi South", mca: "Hon. Julius Mawathe", population: "187,236", recentProject: "Mukuru Health Post", allocation: 33000000 },
  { id: "embakasi-n", name: "Embakasi North", mca: "Hon. James Gakuya", population: "181,388", recentProject: "Dandora Stadium Completion", allocation: 48000000 },
  { id: "embakasi-c", name: "Embakasi Central", mca: "Hon. Benjamin Gathiru", population: "185,948", recentProject: "Kayole Street Lights", allocation: 25000000 },
  { id: "embakasi-e", name: "Embakasi East", mca: "Hon. Babu Owino", population: "193,114", recentProject: "Donholm Primary School Expansion", allocation: 42000000 },
  { id: "embakasi-w", name: "Embakasi West", mca: "Hon. George Theuri", population: "187,020", recentProject: "Umoja Market Flooring", allocation: 29000000 },
  { id: "makadara", name: "Makadara", mca: "Hon. George Aladwa", population: "189,536", recentProject: "Buruburu Library Renovation", allocation: 31000000 },
  { id: "kamukunji", name: "Kamukunji", mca: "Hon. Yusuf Hassan", population: "211,591", recentProject: "Eastleigh Business Hub Security", allocation: 37000000 },
  { id: "starehe", name: "Starehe", mca: "Hon. Amos Mwago", population: "194,561", recentProject: "Pangani Housing Phase 1", allocation: 55000000 },
  { id: "mathare", name: "Mathare", mca: "Hon. Anthony Oluoch", population: "193,416", recentProject: "Mathare Hospital Wing", allocation: 34000000 },
];

const DEFAULT_EXPENSES: Expense[] = [
  { id: "1", description: "City Hall Maintenance", category: "Infrastructure", amount: 2500000, date: "2024-03-01" },
  { id: "2", description: "Nairobi Revenue System Support", category: "Technology", amount: 5500000, date: "2024-03-05" },
  { id: "3", description: "MCA Salary - Hon. Tim Wanyonyi (Gov. Employee)", category: "Salaries", amount: 1200000, date: "2024-03-15", isMP: true },
  { id: "4", description: "MCA Salary - Hon. Babu Owino (Gov. Employee)", category: "Salaries", amount: 1200000, date: "2024-03-15", isMP: true },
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
    constituencies: NAIROBI_CONSTITUENCIES,
    addExpense,
    removeExpense,
    addGoal,
    removeGoal,
    isLoaded,
  };
}
