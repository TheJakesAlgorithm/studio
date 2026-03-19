
"use client";

import { AppShell } from "@/components/layout/shell";
import { useFiscalStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { Target, Trash2, CheckCircle2, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function GoalsPage() {
  const { goals, expenses, addGoal, removeGoal, isLoaded } = useFiscalStore();
  const [formData, setFormData] = useState({
    category: "",
    limitAmount: "",
    timePeriod: "Monthly",
  });

  if (!isLoaded) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.category || !formData.limitAmount) return;
    
    addGoal({
      category: formData.category,
      limitAmount: parseFloat(formData.limitAmount),
      timePeriod: formData.timePeriod,
    });
    
    setFormData({
      category: "",
      limitAmount: "",
      timePeriod: "Monthly",
    });
  };

  // Calculate spending per category for progress bars
  const categorySpending = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        <div>
          <h2 className="text-3xl font-headline font-bold tracking-tight text-primary">Malengo ya Bajeti (Budget Goals)</h2>
          <p className="text-muted-foreground">Define fiscal targets and spending limits per category in KSh.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-1 h-fit shadow-sm border-t-4 border-t-primary">
            <CardHeader>
              <CardTitle className="font-headline">Define New Goal</CardTitle>
              <CardDescription>Set a maximum spending limit for a specific category.</CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="category">Category</Label>
                  <Input 
                    id="category" 
                    value={formData.category} 
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })} 
                    placeholder="e.g. Technology" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="limit">Spending Limit (KSh)</Label>
                  <Input 
                    id="limit" 
                    type="number" 
                    value={formData.limitAmount} 
                    onChange={(e) => setFormData({ ...formData, limitAmount: e.target.value })} 
                    placeholder="0" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="period">Time Period</Label>
                  <Select 
                    value={formData.timePeriod} 
                    onValueChange={(v) => setFormData({ ...formData, timePeriod: v })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                      <SelectItem value="Quarterly">Quarterly</SelectItem>
                      <SelectItem value="Annually">Annually</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" className="w-full">Establish Goal</Button>
              </CardFooter>
            </form>
          </Card>

          <div className="lg:col-span-2 flex flex-col gap-4">
            {goals.length === 0 ? (
              <Card className="border-dashed flex items-center justify-center py-20 bg-muted/20">
                <div className="text-center space-y-2">
                  <Target className="h-10 w-10 mx-auto text-muted-foreground" />
                  <p className="text-muted-foreground">No budget goals defined yet.</p>
                </div>
              </Card>
            ) : (
              goals.map((goal) => {
                const spent = categorySpending[goal.category] || 0;
                const percentage = Math.min((spent / goal.limitAmount) * 100, 100);
                const isOver = spent > goal.limitAmount;

                return (
                  <Card key={goal.id} className="shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <div className="space-y-1">
                        <CardTitle className="text-lg font-headline flex items-center gap-2">
                          {goal.category}
                          {isOver ? (
                            <AlertCircle className="h-4 w-4 text-destructive" />
                          ) : (
                            <CheckCircle2 className="h-4 w-4 text-secondary" />
                          )}
                        </CardTitle>
                        <CardDescription>{goal.timePeriod} Limit: KSh {goal.limitAmount.toLocaleString()}</CardDescription>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => removeGoal(goal.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span>Spent: <span className="font-bold">KSh {spent.toLocaleString()}</span></span>
                        <span className={isOver ? "text-destructive font-bold" : "text-secondary font-bold"}>
                          {percentage.toFixed(0)}%
                        </span>
                      </div>
                      <Progress value={percentage} className={isOver ? "[&>div]:bg-destructive" : "[&>div]:bg-secondary"} />
                      {isOver && (
                        <p className="text-xs text-destructive font-medium">Over budget by KSh {(spent - goal.limitAmount).toLocaleString()}</p>
                      )}
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
