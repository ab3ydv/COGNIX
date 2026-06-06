import React, { Suspense } from "react";
import { Sidebar } from "@/components/Sidebar";
import { createClient } from "@/lib/supabase";
import { CourseCard } from "@/components/dashboard/CourseCard";
import { DashboardSkeleton } from "@/components/dashboard/SkeletonLoader";

export const dynamic = 'force-dynamic';

async function CourseList() {
  const supabase = await createClient();
  
  const { data: courses } = await supabase
    ? await supabase.from('courses').select('*').order('created_at', { ascending: false })
    : { data: [] };

  if (!courses || courses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-800 bg-zinc-900/20 p-20 text-center">
        <p className="text-zinc-500">No courses found in your library yet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}

export default function CoursesPage() {
  return (
    <div className="flex min-h-screen bg-background text-foreground overflow-x-hidden">
      <Sidebar />
      <main className="flex-1 transition-all duration-300 md:ml-20 xl:ml-64">
        <div className="mx-auto max-w-[1400px] px-6 py-8 md:px-10 lg:py-12">
          <header className="mb-10 flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">My Courses</h1>
            <p className="text-zinc-400">All your active learning paths in one place.</p>
          </header>
          
          <Suspense fallback={<DashboardSkeleton />}>
            <CourseList />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
