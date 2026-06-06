"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { Course } from "@/types/database";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Fallback icon if the one from db is missing or broken
  const LucideIcon = (LucideIcons as any)[course.icon_name] || LucideIcons.BookOpen;

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    x.set(e.clientX - left);
    y.set(e.clientY - top);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={onMouseMove}
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-card-border bg-card-bg p-6"
    >
      {/* Mesh Gradient - subtle vibes */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-20 transition-opacity group-hover:opacity-40" />
      
      {/* Texture mockup */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Hover glow */}
      <motion.div 
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: useTransform(
            [x, y],
            ([mx, my]) => `radial-gradient(400px circle at ${mx}px ${my}px, rgba(99, 102, 241, 0.1), transparent 40%)`
          )
        }}
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-accent-primary">
          <LucideIcon size={24} />
        </div>

        <h3 className="mb-2 text-xl font-bold text-white group-hover:text-accent-primary transition-colors">
          {course.title}
        </h3>
        
        <p className="mb-8 text-sm text-zinc-500 line-clamp-2">
          Master the core principles and advanced techniques of {course.title.toLowerCase()} in this comprehensive module.
        </p>

        <div className="mt-auto">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-medium text-zinc-400">Progress</span>
            <span className="font-bold text-white">{course.progress}%</span>
          </div>
          
          {/* Animated Progress Bar */}
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/5 border border-white/5">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${course.progress}%` }}
              transition={{ duration: 1.5, ease: "circOut", delay: 0.5 }}
              className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary"
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
