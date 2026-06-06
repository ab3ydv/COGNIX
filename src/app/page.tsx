import React, { Suspense } from "react";
import { Sidebar } from "@/components/Sidebar";
import { createClient } from "@/lib/supabase";
import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { DashboardSkeleton } from "@/components/dashboard/SkeletonLoader";

export const dynamic = 'force-dynamic';

// TODO: maybe add a notification bell here later? 
// for now just keeping it clean.
const MOCK_COURSES = [
  { id: '1', title: 'Advanced React Patterns', progress: 75, icon_name: 'Code2', created_at: new Date().toISOString() },
  { id: '2', title: 'Fullstack Architecture', progress: 42, icon_name: 'Layers', created_at: new Date().toISOString() },
  { id: '3', title: 'Creative Motion Design', progress: 90, icon_name: 'Sparkles', created_at: new Date().toISOString() },
  { id: '4', title: 'Database Optimization', progress: 15, icon_name: 'Database', created_at: new Date().toISOString() },
];

async function DashboardData() {
  const supabase = await createClient();
  let courses = MOCK_COURSES;
  let isDemo = true;

  if (supabase) {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false });
    
    // Only switch off demo mode if we actually got data back
    if (data && data.length > 0 && !error) {
      courses = data;
      isDemo = false;
    }
  }

  return (
    <div className="relative">
      {isDemo && (
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-500 border border-amber-500/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          Demo Mode (Supabase not connected)
        </div>
      )}
      <BentoGrid courses={courses} />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background text-foreground overflow-x-hidden">
      <Sidebar />
      
      <main className="flex-1 transition-all duration-300 md:ml-20 xl:ml-64">
        <div className="mx-auto max-w-[1400px] px-6 py-8 md:px-10 lg:py-12">
          <header className="mb-10 flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              Learning Dashboard
            </h1>
            <p className="text-zinc-400">
              Pick up right where you left off.
            </p>
          </header>

          <Suspense fallback={<DashboardSkeleton />}>
            <DashboardData />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
