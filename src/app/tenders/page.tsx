
"use client";

import { AppShell } from "@/components/layout/shell";
import { useFiscalStore } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar, Building2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function TendersPage() {
  const { tenders, isLoaded } = useFiscalStore();

  if (!isLoaded) return null;

  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        <div>
          <h2 className="text-3xl font-headline font-bold tracking-tight text-primary">Government Tenders</h2>
          <p className="text-muted-foreground">Public procurement transparency portal for major projects.</p>
        </div>

        <div className="flex items-center gap-4 bg-card p-4 rounded-xl border shadow-sm">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-10" placeholder="Search by tender title or department..." />
          </div>
        </div>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              Tender Database
            </CardTitle>
            <CardDescription>All recorded public procurement contracts.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project Title</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Value (KSh)</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date Listed</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tenders.map((tender) => (
                  <TableRow key={tender.id}>
                    <TableCell className="font-medium">{tender.title}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-3 w-3 text-muted-foreground" />
                        {tender.department}
                      </div>
                    </TableCell>
                    <TableCell className="font-bold text-primary">
                      {tender.value.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={tender.status === "Open" ? "default" : tender.status === "Awarded" ? "secondary" : "outline"}
                        className={tender.status === "Awarded" ? "bg-secondary/10 text-secondary border-secondary/20" : ""}
                      >
                        {tender.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {tender.date}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
