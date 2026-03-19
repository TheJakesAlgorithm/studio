
"use client";

import * as React from "react";
import {
  CreditCard,
  LayoutDashboard,
  Target,
  Sparkles,
  ShieldCheck,
  Briefcase,
  BrainCircuit,
  MapPin,
  Map as MapIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

const navItems = [
  {
    title: "Nairobi Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Ramani ya Jiji (Map)",
    url: "/map",
    icon: MapIcon,
  },
  {
    title: "Gharama (Expenses)",
    url: "/expenses",
    icon: CreditCard,
  },
  {
    title: "Budget Goals",
    url: "/goals",
    icon: Target,
  },
  {
    title: "City Tenders",
    url: "/tenders",
    icon: Briefcase,
  },
  {
    title: "AI Analysis",
    url: "/analysis",
    icon: Sparkles,
  },
  {
    title: "Ask AI",
    url: "/ask-ai",
    icon: BrainCircuit,
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b py-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <MapPin className="size-5" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-headline font-semibold text-lg text-primary">Pesa Yetu</span>
                  <span className="truncate text-xs text-muted-foreground">Nairobi County Hub</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu className="px-2 pt-4">
          {navItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                tooltip={item.title}
                isActive={pathname === item.url}
              >
                <Link href={item.url}>
                  <item.icon className="size-5" />
                  <span className="font-medium">{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="border-t p-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground px-2">
          <div className="h-2 w-2 rounded-full bg-secondary" />
          <span>Nairobi Oversight Active</span>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
