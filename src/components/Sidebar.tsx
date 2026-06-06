"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  BookOpen, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  User
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { id: "courses", label: "My Courses", icon: BookOpen, href: "/courses" },
  { id: "activity", label: "Activity", icon: TrendingUp, href: "/activity" },
  { id: "profile", label: "Profile", icon: User, href: "/profile" },
  { id: "settings", label: "Settings", icon: Settings, href: "/settings" },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Desktop sidebar - sticking to fixed for now */}
      <aside 
        className={cn(
          "fixed left-0 top-0 z-40 hidden h-screen border-r border-card-border bg-background transition-all duration-300 md:flex md:flex-col",
          collapsed ? "w-20" : "w-64"
        )}
      >
        <div className="flex h-20 items-center justify-between px-6">
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="text-xl font-bold tracking-tight text-accent-primary"
              >
                COGNIX
              </motion.span>
            )}
          </AnimatePresence>
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="rounded-lg p-2 hover:bg-card-hover text-zinc-400 transition-colors"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <nav className="flex-1 space-y-2 px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isCurrent = pathname === item.href;

            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "group relative flex w-full items-center rounded-xl p-3 text-sm font-medium transition-colors",
                  isCurrent ? "text-white" : "text-zinc-400 hover:text-white"
                )}
              >
                {isCurrent && (
                  <motion.div
                    layoutId="sidebar-highlight"
                    className="absolute inset-0 rounded-xl bg-accent-primary/10 border border-accent-primary/20"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                
                <Icon size={22} className={cn("relative z-10 shrink-0", isCurrent && "text-accent-primary")} />
                
                {!collapsed && (
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="relative z-10 ml-4 truncate hidden lg:inline-block"
                  >
                    {item.label}
                  </motion.span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-card-border p-4">
          <button className="flex w-full items-center rounded-xl p-3 text-sm font-medium text-zinc-400 hover:bg-red-500/10 hover:text-red-500 transition-colors">
            <LogOut size={22} />
            {!collapsed && <span className="ml-4 hidden lg:inline-block">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 z-50 flex h-16 w-full items-center justify-around border-t border-card-border bg-background/80 px-4 backdrop-blur-lg md:hidden">
        {navItems.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const isCurrent = pathname === item.href;

          return (
            <Link
              key={item.id}
              href={item.href}
              className="relative flex flex-col items-center justify-center gap-1 p-2"
            >
              {isCurrent && (
                <motion.div
                  layoutId="mobile-highlight"
                  className="absolute -top-1 h-1 w-6 rounded-full bg-accent-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                />
              )}
              <Icon size={20} className={cn(isCurrent ? "text-accent-primary" : "text-zinc-500")} />
            </Link>
          );
        })}
      </nav>
    </>
  );
}
