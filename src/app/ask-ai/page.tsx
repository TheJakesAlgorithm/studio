"use client";

import { useState, useRef, useEffect } from "react";
import { AppShell } from "@/components/layout/shell";
import { useFiscalStore } from "@/lib/store";
import { chatWithGemini } from "@/ai/flows/chat-flow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BrainCircuit, Send, User, Bot, Loader2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Message {
  role: "user" | "model";
  content: string;
}

export default function AskAIPage() {
  const { expenses, goals, tenders, isLoaded } = useFiscalStore();
  const [messages, setMessages] = useState<Message[]>([
    { role: "model", content: "Jambo! I am your Pesa Yetu AI assistant. Ask me anything about the current government spending, MP salaries, or active tenders." }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (!isLoaded) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const result = await chatWithGemini({
        message: userMessage,
        history: messages,
        context: { expenses, goals, tenders }
      });

      setMessages((prev) => [...prev, { role: "model", content: result.response }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: "model", content: "I'm sorry, I encountered an error while processing your request. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppShell>
      <div className="flex flex-col h-[calc(100vh-12rem)] max-w-4xl mx-auto">
        <div className="mb-6">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-primary flex items-center gap-3">
            <BrainCircuit className="h-8 w-8" />
            Uliza AI (Ask AI)
          </h2>
          <p className="text-muted-foreground">Get instant insights into Kenyan public finance using Gemini.</p>
        </div>

        <Card className="flex-1 flex flex-col overflow-hidden border-2 border-primary/10 shadow-xl bg-card/50 backdrop-blur-sm">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-6">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                      msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                    }`}>
                      {msg.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                      msg.role === "user" 
                        ? "bg-primary text-primary-foreground rounded-tr-none" 
                        : "bg-background border border-border rounded-tl-none"
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-3 max-w-[85%]">
                    <div className="h-8 w-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shrink-0 animate-pulse">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div className="p-4 rounded-2xl bg-background border border-border rounded-tl-none flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      <span className="text-xs text-muted-foreground italic">Gemini is thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={scrollRef} />
            </div>
          </ScrollArea>

          <div className="p-4 border-t bg-background/50">
            <form onSubmit={handleSend} className="flex gap-3">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about tenders, MP salaries, or specific spending..."
                className="flex-1 bg-background"
                disabled={isLoading}
              />
              <Button type="submit" disabled={isLoading || !input.trim()} className="shrink-0">
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                <span className="ml-2 hidden sm:inline">Send</span>
              </Button>
            </form>
            <div className="mt-2 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              <Badge 
                variant="outline" 
                className="cursor-pointer hover:bg-primary/5 whitespace-nowrap"
                onClick={() => setInput("Who is the highest paid MP?")}
              >
                Highest paid MP?
              </Badge>
              <Badge 
                variant="outline" 
                className="cursor-pointer hover:bg-primary/5 whitespace-nowrap"
                onClick={() => setInput("Tell me about Infrastructure tenders.")}
              >
                Active tenders?
              </Badge>
              <Badge 
                variant="outline" 
                className="cursor-pointer hover:bg-primary/5 whitespace-nowrap"
                onClick={() => setInput("Are we overspending in Technology?")}
              >
                Budget alerts?
              </Badge>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
