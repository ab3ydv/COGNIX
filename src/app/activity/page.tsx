import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { ActivityTile } from "@/components/dashboard/ActivityTile";
import { TrendingUp, Clock, Award, Target } from "lucide-react";

const stats = [
  { label: "Total Study Time", value: "142h", icon: Clock, color: "text-blue-500" },
  { label: "Courses Completed", value: "12", icon: Award, color: "text-purple-500" },
  { label: "Daily Average", value: "2.4h", icon: TrendingUp, color: "text-emerald-500" },
  { label: "Goal Progress", value: "88%", icon: Target, color: "text-amber-500" },
];

export default function ActivityPage() {
  return (
    <div className="flex min-h-screen bg-background text-foreground overflow-x-hidden">
      <Sidebar />
      <main className="flex-1 transition-all duration-300 md:ml-20 xl:ml-64">
        <div className="mx-auto max-w-[1400px] px-6 py-8 md:px-10 lg:py-12">
          <header className="mb-10 flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Activity Insights</h1>
            <p className="text-zinc-400">Track your progress and learning habits.</p>
          </header>
          
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-10">
            {stats.map((stat, i) => (
              <div key={i} className="rounded-3xl border border-card-border bg-card-bg p-6">
                <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 ${stat.color}`}>
                  <stat.icon size={20} />
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-zinc-500">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-card-border bg-card-bg overflow-hidden h-fit">
            <div className="p-6 border-b border-card-border">
              <h2 className="text-xl font-bold text-white">Heatmap</h2>
            </div>
            <div className="p-6">
              <ActivityTile />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
