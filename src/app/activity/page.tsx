import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { ActivityTile } from "@/components/dashboard/ActivityTile";

export default function ActivityPage() {
  return (
    <div className="flex min-h-screen bg-background text-foreground overflow-x-hidden">
      <Sidebar />
      <main className="flex-1 transition-all duration-300 md:ml-20 xl:ml-64">
        <div className="mx-auto max-w-[1400px] px-6 py-8 md:px-10 lg:py-12">
          <header className="mb-10 flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Your Activity</h1>
            <p className="text-zinc-400">Detailed breakdown of your learning streaks.</p>
          </header>
          
          <div className="grid gap-6">
            <div className="h-fit">
              <ActivityTile />
            </div>
            <div className="flex h-[300px] items-center justify-center rounded-3xl border border-dashed border-zinc-800 bg-zinc-900/20">
              <p className="text-zinc-500 italic">Weekly reports and detailed stats coming soon...</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
