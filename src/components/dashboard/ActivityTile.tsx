"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

export function ActivityTile() {
  // Generate mock data for the contribution graph
  const weeks = 18;
  const daysPerWeek = 7;
  const activityData = Array.from({ length: weeks * daysPerWeek }, () => Math.floor(Math.random() * 5));

  return (
    <div className="relative h-full overflow-hidden rounded-3xl border border-card-border bg-card-bg p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-white">Learning Activity</h3>
          <p className="text-sm text-zinc-500">Your engagement over the last 4 months</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-primary/10 text-accent-primary">
          <TrendingUp size={20} />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex gap-1 overflow-hidden">
          {Array.from({ length: weeks }).map((_, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {Array.from({ length: daysPerWeek }).map((_, dayIndex) => {
                const level = activityData[weekIndex * daysPerWeek + dayIndex];
                return (
                  <motion.div
                    key={dayIndex}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ 
                      delay: (weekIndex * 0.05) + (dayIndex * 0.01),
                      type: "spring",
                      stiffness: 400,
                      damping: 20
                    }}
                    className="h-3 w-3 rounded-sm md:h-4 md:w-4"
                    style={{
                      backgroundColor: 
                        level === 0 ? "#1a1a1e" :
                        level === 1 ? "rgba(99, 102, 241, 0.2)" :
                        level === 2 ? "rgba(99, 102, 241, 0.4)" :
                        level === 3 ? "rgba(99, 102, 241, 0.7)" :
                        "rgb(99, 102, 241)"
                    }}
                  />
                );
              })}
            </div>
          ))}
        </div>
        
        <div className="mt-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-wider text-zinc-600">
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <div className="flex items-center gap-1.5 ml-auto">
            <span>Less</span>
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4].map((l) => (
                <div 
                  key={l} 
                  className="h-2 w-2 rounded-sm" 
                  style={{ 
                    backgroundColor: 
                      l === 0 ? "#1a1a1e" :
                      l === 1 ? "rgba(99, 102, 241, 0.2)" :
                      l === 2 ? "rgba(99, 102, 241, 0.4)" :
                      l === 3 ? "rgba(99, 102, 241, 0.7)" :
                      "rgb(99, 102, 241)"
                  }} 
                />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
