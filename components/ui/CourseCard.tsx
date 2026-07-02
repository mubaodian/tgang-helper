"use client";

import { Course } from "@/types";
import { motion } from "framer-motion";

interface CourseCardProps {
  course: Course;
  onClick: (course: Course) => void;
}

const levelColors = {
  beginner: "border-green-300 hover:border-green-500 bg-green-50/50",
  intermediate: "border-blue-300 hover:border-blue-500 bg-blue-50/50",
  advanced: "border-purple-300 hover:border-purple-500 bg-purple-50/50",
};

const levelLabels = {
  beginner: "初级",
  intermediate: "中级",
  advanced: "高级",
};

const levelBadgeColors = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-blue-100 text-blue-700",
  advanced: "bg-purple-100 text-purple-700",
};

export default function CourseCard({ course, onClick }: CourseCardProps) {
  const minutes = Math.floor(course.duration / 60);
  const exerciseCount = course.exercises.length;

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(course)}
      className={`w-full p-4 rounded-xl border-2 text-left transition-colors ${levelColors[course.level]}`}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-gray-800 text-lg">{course.name}</h3>
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium ${levelBadgeColors[course.level]}`}
        >
          {levelLabels[course.level]}
        </span>
      </div>

      <div className="flex gap-4 text-sm text-gray-500">
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {minutes} 分钟
        </span>
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          {exerciseCount} 组训练
        </span>
      </div>

      {/* Exercise preview */}
      <div className="flex gap-1.5 mt-2">
        {course.exercises.slice(0, 4).map((ex, i) => (
          <span
            key={i}
            className="text-xs px-1.5 py-0.5 rounded bg-white/70 text-gray-600"
          >
            {ex.type === "quick" ? "快缩" : ex.type === "sustained" ? "保持" : "阶梯"}
          </span>
        ))}
        {course.exercises.length > 4 && (
          <span className="text-xs text-gray-400">+{course.exercises.length - 4}</span>
        )}
      </div>
    </motion.button>
  );
}
