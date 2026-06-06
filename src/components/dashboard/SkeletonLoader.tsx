import React from "react";

export function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {/* Hero Skeleton */}
      <div className="md:col-span-2 lg:col-span-2 xl:col-span-2 h-[240px] animate-pulse rounded-3xl bg-card-bg border border-card-border" />
      
      {/* Activity Skeleton */}
      <div className="md:col-span-2 lg:col-span-1 xl:col-span-2 h-[240px] animate-pulse rounded-3xl bg-card-bg border border-card-border" />

      {/* Course Skeletons */}
      {[1, 2, 3, 4].map((i) => (
        <div 
          key={i} 
          className="h-[320px] animate-pulse rounded-3xl bg-card-bg border border-card-border flex flex-col p-6"
        >
          <div className="mb-6 h-12 w-12 rounded-2xl bg-white/5" />
          <div className="mb-2 h-6 w-3/4 rounded-lg bg-white/5" />
          <div className="mb-8 h-4 w-full rounded-lg bg-white/5" />
          <div className="mt-auto h-2 w-full rounded-full bg-white/5" />
        </div>
      ))}
    </div>
  );
}
