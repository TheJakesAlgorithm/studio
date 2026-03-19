
"use client";

import { AppShell } from "@/components/layout/shell";
import { useFiscalStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { analyzeBudgetPerformance, BudgetPerformanceAnalyzerOutput } from "@/ai/flows/budget-performance-analyzer-flow";
import { useState } from "react";
import { Sparkles, BrainCircuit, CheckCircle2, AlertTriangle, Loader2, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function AnalysisPage() {
  const { expenses, goals, isLoaded } = useFiscalStore();
  const [analysis, setAnalysis] = useState<BudgetPerformanceAnalyzerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isLoaded) return null;

  const runAnalysis = async () => {
    setIsLoading(true);
    try {
      const result = await analyzeBudgetPerformance({
        expenses: expenses.map(({ description, category, amount, date }) => ({
          description, category, amount, date
        })),
        budgetGoals: goals.map(({ category, limitAmount, timePeriod }) => ({
          category, limitAmount, timePeriod
        }))
      });
      setAnalysis(result);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-headline font-bold tracking-tight text-primary">Uchambuzi wa AI (AI Analysis)</h2>
            <p className="text-muted-foreground">Deep analysis of Kenyan spending patterns vs. goals.</p>
          </div>
          <Button 
            onClick={runAnalysis} 
            disabled={isLoading || expenses.length === 0}
            className="font-semibold shadow-md bg-primary hover:bg-primary/90"
            size="lg"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-5 w-5" />
            )}
            Run AI Analysis
          </Button>
        </div>

        {!analysis && !isLoading && (
          <div className="flex flex-col items-center justify-center py-24 bg-card rounded-xl border border-dashed border-primary/30 shadow-sm text-center">
            <div className="bg-primary/10 p-4 rounded-full mb-4">
              <BrainCircuit className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-xl font-headline font-semibold mb-2">Tayari Kuchanganua</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Our AI analyst will evaluate your current expenses in KSh against defined budget goals to identify efficiencies.
            </p>
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center py-24 space-y-4">
            <Loader2 className="h-12 w-12 text-primary animate-spin" />
            <p className="text-muted-foreground animate-pulse">Aggregating departmental data and running fiscal simulations...</p>
          </div>
        )}

        {analysis && !isLoading && (
          <div className="grid gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="shadow-lg border-l-4 border-l-secondary">
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                  Executive Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed text-muted-foreground italic">
                  "{analysis.summary}"
                </p>
              </CardContent>
            </Card>

            <div className="grid gap-8 md:grid-cols-2">
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2 text-destructive">
                    <AlertTriangle className="h-5 w-5" />
                    Overspending Detection
                  </CardTitle>
                  <CardDescription>Categories exceeding defined thresholds.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analysis.overspendingAreas.length > 0 ? (
                      analysis.overspendingAreas.map((area, idx) => (
                        <div key={idx} className="p-4 rounded-lg bg-destructive/5 border border-destructive/10">
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-bold text-destructive">{area.category}</span>
                            <Badge variant="destructive">- KSh {area.difference.toLocaleString()}</Badge>
                          </div>
                          <div className="text-xs text-muted-foreground grid grid-cols-2 gap-2 mt-2">
                            <span>Budgeted: KSh {area.budgetedAmount.toLocaleString()}</span>
                            <span>Actual: KSh {area.actualSpending.toLocaleString()}</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-6 text-muted-foreground">
                        No critical overspending detected. Well done!
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2 text-primary">
                    <Lightbulb className="h-5 w-5" />
                    Strategic Recommendations
                  </CardTitle>
                  <CardDescription>Actionable insights for fiscal optimization.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {analysis.recommendations.map((rec, idx) => (
                      <li key={idx} className="flex gap-3 text-sm">
                        <div className="h-5 w-5 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                          <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                        </div>
                        <span className="text-muted-foreground leading-relaxed">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
