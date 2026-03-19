
"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/shell";
import { useFiscalStore, Constituency } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, Hammer, Wallet, Info, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function MapPage() {
  const { constituencies, isLoaded } = useFiscalStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  if (!isLoaded) return null;

  const selectedConstituency = constituencies.find(c => c.id === selectedId);
  const filteredConstituencies = constituencies.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-headline font-bold tracking-tight text-primary">Ramani ya Jiji (City Map)</h2>
            <p className="text-muted-foreground">Interactive map of Nairobi's 17 constituencies and their fiscal status.</p>
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search constituency..." 
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Stylized Interactive Map Area */}
          <Card className="lg:col-span-7 shadow-xl overflow-hidden bg-white/50 border-2 border-primary/5">
            <CardHeader className="bg-primary/5 border-b">
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Select a Constituency
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 flex items-center justify-center min-h-[500px]">
              {/* This is a simplified grid representation of Nairobi's constituencies layout */}
              <div className="grid grid-cols-4 md:grid-cols-5 gap-3 w-full max-w-2xl">
                {filteredConstituencies.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedId(c.id)}
                    className={`
                      relative aspect-square flex flex-col items-center justify-center p-2 rounded-xl border-2 transition-all
                      ${selectedId === c.id 
                        ? 'bg-primary text-primary-foreground border-primary scale-105 shadow-lg z-10' 
                        : 'bg-background hover:bg-primary/5 hover:border-primary/30 border-primary/10 text-muted-foreground'}
                    `}
                  >
                    <span className="text-[10px] font-bold uppercase text-center leading-tight">
                      {c.name}
                    </span>
                    {selectedId === c.id && (
                      <div className="absolute top-1 right-1">
                        <Badge variant="secondary" className="px-1 py-0 h-4 text-[8px]">ACTIVE</Badge>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </CardContent>
            <div className="bg-muted/30 p-4 border-t text-xs flex justify-center gap-4">
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-sm bg-primary" /> Selected
              </div>
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-sm bg-background border border-primary/10" /> Available
              </div>
            </div>
          </Card>

          {/* Details Panel */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {selectedConstituency ? (
              <Card className="shadow-lg border-l-4 border-l-secondary animate-in slide-in-from-right-4 duration-300">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl font-headline text-primary">
                        {selectedConstituency.name}
                      </CardTitle>
                      <CardDescription>Constituency Profile & Funding</CardDescription>
                    </div>
                    <Badge className="bg-secondary">{selectedConstituency.id.toUpperCase()}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-muted/50 border">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Users className="h-4 w-4" />
                        <span className="text-xs font-semibold">Population</span>
                      </div>
                      <div className="text-lg font-bold">{selectedConstituency.population}</div>
                    </div>
                    <div className="p-4 rounded-xl bg-muted/50 border">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Wallet className="h-4 w-4" />
                        <span className="text-xs font-semibold">Allocation</span>
                      </div>
                      <div className="text-lg font-bold text-primary">
                        KSh {(selectedConstituency.allocation / 1000000).toFixed(1)}M
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-bold flex items-center gap-2">
                      <Info className="h-4 w-4 text-primary" />
                      Government Leadership
                    </h4>
                    <div className="p-4 rounded-xl border-2 border-primary/10 bg-primary/5 flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-bold">{selectedConstituency.mca}</div>
                        <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Member of County Assembly</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-bold flex items-center gap-2">
                      <Hammer className="h-4 w-4 text-secondary" />
                      Ongoing Urban Project
                    </h4>
                    <Card className="bg-secondary/5 border-secondary/20 shadow-none">
                      <CardContent className="p-4">
                        <p className="text-sm font-medium">{selectedConstituency.recentProject}</p>
                        <p className="text-[10px] text-muted-foreground mt-1 uppercase">Infrastructure & Service Delivery</p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center bg-muted/20 border-2 border-dashed rounded-xl p-12 text-center">
                <MapPin className="h-12 w-12 text-muted-foreground/30 mb-4" />
                <h3 className="text-lg font-semibold text-muted-foreground">Hakuna Maeneo Yaliyochaguliwa</h3>
                <p className="text-sm text-muted-foreground max-w-[250px] mt-2">
                  Click on any constituency in the map to view its fiscal profile and current projects.
                </p>
              </div>
            )}

            <Card className="bg-primary text-primary-foreground shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-headline font-bold mb-2">Did you know?</h3>
                <p className="text-sm opacity-90 leading-relaxed">
                  Nairobi County receives the largest share of equitable revenue in Kenya due to its high urban population and infrastructure needs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
