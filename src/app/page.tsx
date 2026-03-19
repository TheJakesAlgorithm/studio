
"use client";

import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useFiscalStore } from "@/lib/store";
import { CreditCard, TrendingDown, TrendingUp, Wallet, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell,
  PieChart,
  Pie
} from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export default function Dashboard() {
  const { expenses, goals, isLoaded } = useFiscalStore();

  if (!isLoaded) return null;

  const totalSpending = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const recentExpenses = expenses.slice(0, 5);
  
  // Categorized spending data
  const spendingByCategory = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  const barData = Object.entries(spendingByCategory).map(([name, value]) => ({
    name,
    total: value,
  }));

  const pieData = Object.entries(spendingByCategory).map(([name, value]) => ({
    name,
    value,
  }));

  const COLORS = ['#2989CC', '#26C9BB', '#1F6B9F', '#1EA196', '#34A2E5'];

  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        <div>
          <h2 className="text-3xl font-headline font-bold tracking-tight text-primary">Financial Overview</h2>
          <p className="text-muted-foreground">Monitor government departmental spending and fiscal performance.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-l-4 border-l-primary shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spending</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">${totalSpending.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <span className="text-secondary flex items-center">
                  <ArrowUpRight className="h-3 w-3" /> +12.5%
                </span>
                from last month
              </p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-secondary shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Transactions</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{expenses.length}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Across {Object.keys(spendingByCategory).length} categories
              </p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-primary shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Expense</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">
                ${(totalSpending / (expenses.length || 1)).toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </div>
              <p className="text-xs text-muted-foreground mt-1 text-secondary font-medium">
                Within acceptable range
              </p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-secondary shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Budget Goals</CardTitle>
              <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{goals.length}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {goals.length > 0 ? "Active tracking enabled" : "No goals set yet"}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
          <Card className="lg:col-span-4 shadow-sm overflow-hidden">
            <CardHeader>
              <CardTitle className="font-headline">Spending by Category</CardTitle>
              <CardDescription>Major expenditure distribution across departments.</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <div className="h-[300px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <XAxis 
                      dataKey="name" 
                      stroke="#888888" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      stroke="#888888" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(value) => `$${value}`} 
                    />
                    <Tooltip 
                      cursor={{ fill: 'transparent' }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border bg-background p-2 shadow-sm">
                              <div className="grid grid-cols-2 gap-2">
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">
                                    {payload[0].payload.name}
                                  </span>
                                  <span className="font-bold text-muted-foreground">
                                    ${payload[0].value?.toLocaleString()}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar 
                      dataKey="total" 
                      fill="hsl(var(--primary))" 
                      radius={[4, 4, 0, 0]} 
                      barSize={40}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3 shadow-sm">
            <CardHeader>
              <CardTitle className="font-headline">Recent Expenditures</CardTitle>
              <CardDescription>Last {recentExpenses.length} transactions recorded.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {recentExpenses.map((expense) => (
                  <div key={expense.id} className="flex items-center">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">{expense.description}</p>
                      <p className="text-xs text-muted-foreground">{expense.category} • {expense.date}</p>
                    </div>
                    <div className="ml-auto font-medium text-primary">
                      +${expense.amount.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
