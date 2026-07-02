"use client";

import { motion } from "framer-motion";
import { TrainingPhase } from "@/types";

interface BreathingCircleProps {
  phase: TrainingPhase;
  duration: number;
  size?: number;
}

export default function BreathingCircle({
  phase,
  duration,
  size = 240,
}: BreathingCircleProps) {
  const colorMap: Record<TrainingPhase, string> = {
    contract: "#60a5fa",
    relax: "#34d399",
    hold: "#fbbf24",
  };

  const labelMap: Record<TrainingPhase, string> = {
    contract: "收缩",
    relax: "放松",
    hold: "保持",
  };

  const scaleMap: Record<TrainingPhase, number[]> = {
    contract: [1, 0.55],
    relax: [0.55, 1],
    hold: [0.7, 0.7],
  };

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {/* Outer ring */}
      <motion.div
        className="absolute rounded-full border-4 opacity-20"
        style={{
          width: size,
          height: size,
          borderColor: colorMap[phase],
        }}
      />

      {/* Animated circle */}
      <motion.div
        className="rounded-full flex items-center justify-center"
        style={{
          backgroundColor: colorMap[phase],
        }}
        animate={{
          width: size * scaleMap[phase][0],
          height: size * scaleMap[phase][0],
        }}
        transition={{
          duration: phase === "hold" ? 0.3 : duration,
          ease: "easeInOut",
          repeat: phase === "hold" ? 0 : Infinity,
          repeatType: "reverse",
        }}
      >
        <motion.div
          className="rounded-full flex items-center justify-center"
          style={{
            backgroundColor: colorMap[phase],
            opacity: 0.7,
          }}
          animate={{
            width: size * scaleMap[phase][0] * 0.85,
            height: size * scaleMap[phase][0] * 0.85,
          }}
          transition={{
            duration: phase === "hold" ? 0.3 : duration,
            ease: "easeInOut",
            repeat: phase === "hold" ? 0 : Infinity,
            repeatType: "reverse",
          }}
        />
      </motion.div>

      {/* Label */}
      <motion.span
        className="absolute text-white font-bold text-2xl z-10 drop-shadow-lg"
        animate={{ opacity: [1, 0.8, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        {labelMap[phase]}
      </motion.span>
    </div>
  );
}
