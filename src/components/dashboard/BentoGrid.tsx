"use client";

import React from "react";
import { motion } from "framer-motion";
import { HeroTile } from "./HeroTile";
import { CourseCard } from "./CourseCard";
import { ActivityTile } from "./ActivityTile";
import { Course } from "@/types/database";

interface BentoGridProps {
  courses: Course[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
    },
  },
};

export function BentoGrid({ courses }: BentoGridProps) {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {/* Hero Tile - Spans 2 cols on tablet/desktop */}
      <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-2 xl:col-span-2">
        <HeroTile name="Abhishek" streak={12} />
      </motion.div>

      {/* Activity Tile - Medium size */}
      <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-1 xl:col-span-2">
        <ActivityTile />
      </motion.div>

      {/* Dynamic Course Tiles */}
      {courses.map((course) => (
        <motion.div key={course.id} variants={itemVariants}>
          <CourseCard course={course} />
        </motion.div>
      ))}
    </motion.section>
  );
}
