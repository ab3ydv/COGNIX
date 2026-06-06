"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Flame, Sparkles } from "lucide-react";

interface HeroTileProps {
  name: string;
  streak: number;
}

export function HeroTile({ name, streak }: HeroTileProps) {
  const tileRef = useRef<HTMLDivElement>(null);
  
  // local mouse tracking for the glow effect
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tileRef.current) return;
    const b = tileRef.current.getBoundingClientRect();
    mx.set(e.clientX - b.left);
    my.set(e.clientY - b.top);
  };

  return (
    <motion.div
      ref={tileRef}
      onMouseMove={onMove}
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative h-full min-h-[260px] overflow-hidden rounded-3xl border border-card-border bg-card-bg p-8 flex flex-col justify-between"
    >
      {/* Dynamic glow - love this effect */}
      <motion.div 
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: useTransform(
            [mx, my],
            ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(99, 102, 241, 0.15), transparent 40%)`
          )
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center gap-2 text-accent-primary mb-4">
          <Sparkles size={20} className="animate-pulse" />
          <span className="text-sm font-medium uppercase tracking-wider">Premium Member</span>
        </div>
        
        <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl">
          Welcome back, <span className="text-white">{name}</span>
        </h2>
        <p className="mt-4 max-w-md text-zinc-400 text-lg">
          You've completed 85% of your weekly goals. Keep the momentum going!
        </p>
      </div>

      <div className="relative z-10 mt-8 flex items-center gap-6">
        <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-2 border border-white/10 backdrop-blur-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/20 text-orange-500">
            <Flame size={24} />
          </div>
          <div>
            <div className="text-xl font-bold text-white">{streak}</div>
            <div className="text-xs text-zinc-500 uppercase font-semibold">Day Streak</div>
          </div>
        </div>

        <div className="flex -space-x-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-10 w-10 rounded-full border-2 border-card-bg bg-zinc-800" />
          ))}
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-card-bg bg-accent-primary text-xs font-bold text-white">
            +12
          </div>
        </div>
      </div>

      {/* Abstract Background Element */}
      <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-accent-primary/5 blur-3xl" />
    </motion.div>
  );
}
