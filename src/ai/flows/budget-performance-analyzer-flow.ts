
'use server';
/**
 * @fileOverview An AI Budget Analyst that analyzes Nairobi City County department expenses against budget goals.
 *
 * - analyzeBudgetPerformance - A function that handles the budget performance analysis process.
 * - BudgetPerformanceAnalyzerInput - The input type for the analyzeBudgetPerformance function.
 * - BudgetPerformanceAnalyzerOutput - The return type for the analyzeBudgetPerformance function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExpenseSchema = z.object({
  description: z.string().describe('A brief description of the expense.'),
  category: z.string().describe('The category of the expense (e.g., "Salaries", "Utilities", "Office Supplies").'),
  amount: z.number().describe('The monetary amount of the expense.'),
  date: z.string().describe('The date the expense was incurred, in YYYY-MM-DD format.'),
});

const BudgetGoalSchema = z.object({
  category: z.string().describe('The category for which the budget goal is set.'),
  limitAmount: z.number().describe('The maximum allowed spending for this category.'),
  timePeriod: z.string().describe('The time period for the budget goal (e.g., "Monthly", "Quarterly", "Annually").'),
});

const OverspendingAreaSchema = z.object({
  category: z.string().describe('The category where overspending occurred.'),
  budgetedAmount: z.number().describe('The budgeted amount for this category.'),
  actualSpending: z.number().describe('The actual spending in this category.'),
  difference: z.number().describe('The difference between actual spending and budgeted amount (actual - budgeted).'),
});

export const BudgetPerformanceAnalyzerInputSchema = z.object({
  expenses: z.array(ExpenseSchema).describe('A list of all recorded Nairobi City County expenses.'),
  budgetGoals: z.array(BudgetGoalSchema).describe('A list of set budget goals for various categories.'),
});

export type BudgetPerformanceAnalyzerInput = z.infer<typeof BudgetPerformanceAnalyzerInputSchema>;

export const BudgetPerformanceAnalyzerOutputSchema = z.object({
  summary: z.string().describe('A concise summary of Nairobi\u0027s budget performance.'),
  overspendingAreas: z.array(OverspendingAreaSchema).describe('A list of specific city categories where overspending occurred.'),
  recommendations: z.array(z.string()).describe('Concrete recommendations for potential adjustments or areas for urban efficiency improvements.'),
});

export type BudgetPerformanceAnalyzerOutput = z.infer<typeof BudgetPerformanceAnalyzerOutputSchema>;

export async function analyzeBudgetPerformance(input: BudgetPerformanceAnalyzerInput): Promise<BudgetPerformanceAnalyzerOutput> {
  return budgetPerformanceAnalyzerFlow(input);
}

const budgetPerformancePrompt = ai.definePrompt({
  name: 'budgetPerformancePrompt',
  input: { schema: BudgetPerformanceAnalyzerInputSchema },
  output: { schema: BudgetPerformanceAnalyzerOutputSchema },
  prompt: `You are an AI-powered Budget Analyst for Nairobi City County. Your task is to analyze the provided departmental expenses against the set budget goals, identify areas of overspending in the capital, and suggest concrete actions for metropolitan fiscal efficiency.

Nairobi City County Expenses:
{{#each expenses}}
- Category: {{{category}}}, Description: {{{description}}}, Amount: {{{amount}}}, Date: {{{date}}}
{{/each}}

Nairobi Budget Goals:
{{#each budgetGoals}}
- Category: {{{category}}}, Limit: {{{limitAmount}}}, Time Period: {{{timePeriod}}}
{{/each}}

Based on this data, provide:
1. A concise summary of Nairobi's budget performance.
2. A list of specific categories where overspending occurred, including the budgeted amount, actual spending, and the difference.
3. Concrete recommendations for potential adjustments or areas for urban efficiency improvements.

Ensure the output strictly adheres to the JSON schema provided, focusing on the context of a major African capital city.`,
});

const budgetPerformanceAnalyzerFlow = ai.defineFlow(
  {
    name: 'budgetPerformanceAnalyzerFlow',
    inputSchema: BudgetPerformanceAnalyzerInputSchema,
    outputSchema: BudgetPerformanceAnalyzerOutputSchema,
  },
  async (input) => {
    const { output } = await budgetPerformancePrompt(input);
    return output!;
  },
);
