"use client";

import { motion } from "framer-motion";
import { ExerciseType } from "@/types";

interface PoseGuideProps {
  exerciseType: ExerciseType;
  size?: number;
}

export default function PoseGuide({ exerciseType, size = 180 }: PoseGuideProps) {
  const descriptions: Record<ExerciseType, string> = {
    quick: "快速收缩与放松盆底肌，像电梯快速上下",
    sustained: "缓慢收缩并保持，感受肌肉持续收紧",
    ladder: "逐级递增收缩力度，像爬楼梯一样逐步加强",
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Head */}
        <motion.circle
          cx="100"
          cy="40"
          r="22"
          fill="#e2e8f0"
          stroke="#94a3b8"
          strokeWidth="2"
        />

        {/* Body */}
        <motion.line
          x1="100"
          y1="62"
          x2="100"
          y2="170"
          stroke="#94a3b8"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Arms */}
        <line x1="100" y1="90" x2="60" y2="140" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
        <line x1="100" y1="90" x2="140" y2="140" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />

        {/* Legs */}
        <line x1="100" y1="170" x2="70" y2="270" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
        <line x1="100" y1="170" x2="130" y2="270" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />

        {/* Pelvic area highlight */}
        <motion.ellipse
          cx="100"
          cy="160"
          rx="28"
          ry="18"
          fill="#60a5fa"
          initial={{ opacity: 0.3 }}
          animate={{
            opacity: exerciseType === "quick" ? [0.3, 0.7, 0.3] : exerciseType === "sustained" ? [0.5, 0.8, 0.5] : [0.3, 0.5, 0.7, 0.5, 0.3],
            scale: exerciseType === "quick" ? [1, 0.85, 1] : exerciseType === "ladder" ? [1, 0.9, 0.8, 0.9, 1] : 1,
          }}
          transition={{
            duration: exerciseType === "ladder" ? 4 : 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Feet */}
        <ellipse cx="65" cy="275" rx="14" ry="6" fill="#cbd5e1" />
        <ellipse cx="135" cy="275" rx="14" ry="6" fill="#cbd5e1" />
      </svg>

      <p className="text-sm text-gray-500 text-center max-w-[220px]">
        {descriptions[exerciseType]}
      </p>
    </div>
  );
}
