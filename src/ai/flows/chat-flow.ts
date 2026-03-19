'use server';
/**
 * @fileOverview A conversational AI agent for Pesa Yetu that answers questions about Kenyan government spending.
 *
 * - chatWithGemini - A function that handles the conversational process.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ChatInputSchema = z.object({
  message: z.string().describe('The user message or question.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string()
  })).optional().describe('The conversation history.'),
  context: z.object({
    expenses: z.array(z.any()),
    goals: z.array(z.any()),
    tenders: z.array(z.any()),
  }).describe('The current fiscal data context (expenses, goals, tenders).'),
});

export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  response: z.string().describe('The AI generated response.'),
});

export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chatWithGemini(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const chatPrompt = ai.definePrompt({
  name: 'chatPrompt',
  input: { schema: ChatInputSchema },
  output: { schema: ChatOutputSchema },
  prompt: `You are the Pesa Yetu AI Assistant, an expert in Kenyan government fiscal transparency and accountability.
Your goal is to help citizens understand how public money (Pesa Yetu) is being spent.

CONTEXT DATA:
- Expenses: {{{JSONserialize context.expenses}}}
- Budget Goals: {{{JSONserialize context.goals}}}
- Active Tenders: {{{JSONserialize context.tenders}}}

INSTRUCTIONS:
1. Use the provided context to answer questions about spending, MP salaries (Hon. members), and tenders.
2. Be objective, transparent, and polite.
3. If a question is about overspending, reference the specific budget goals.
4. If asked about "MP salaries", highlight that these are government official costs.
5. All amounts are in Kenyan Shillings (KSh).
6. Use Swahili greetings occasionally (e.g., "Jambo", "Habari") to stay consistent with the "Pesa Yetu" brand, but respond primarily in English unless asked otherwise.

Conversation History:
{{#each history}}
{{role}}: {{{content}}}
{{/each}}

User Question: {{{message}}}

Provide a clear, insightful response based ONLY on the data provided. If you don't have the data, state that you don't have information on that specific item.`,
});

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const { output } = await chatPrompt(input);
    return output!;
  }
);
