import { Course } from "@/types";

export const courses: Course[] = [
  // Male - Beginner (5min)
  {
    id: "male-beginner",
    name: "男性初级",
    gender: "male",
    level: "beginner",
    duration: 300,
    exercises: [
      { type: "quick", contractDuration: 3, relaxDuration: 6, repeats: 10, description: "快速收缩-放松" },
      { type: "sustained", contractDuration: 5, relaxDuration: 5, repeats: 8, description: "持续收缩保持" },
      { type: "quick", contractDuration: 3, relaxDuration: 6, repeats: 10, description: "快速收缩-放松" },
    ],
  },
  // Male - Intermediate (8min)
  {
    id: "male-intermediate",
    name: "男性中级",
    gender: "male",
    level: "intermediate",
    duration: 480,
    exercises: [
      { type: "quick", contractDuration: 3, relaxDuration: 5, repeats: 12, description: "快速收缩-放松" },
      { type: "sustained", contractDuration: 8, relaxDuration: 5, repeats: 8, description: "长时间保持" },
      { type: "ladder", contractDuration: 6, relaxDuration: 4, repeats: 6, description: "阶梯式收缩" },
      { type: "quick", contractDuration: 3, relaxDuration: 5, repeats: 10, description: "收尾快速收缩" },
    ],
  },
  // Male - Advanced (12min)
  {
    id: "male-advanced",
    name: "男性高级",
    gender: "male",
    level: "advanced",
    duration: 720,
    exercises: [
      { type: "quick", contractDuration: 2, relaxDuration: 3, repeats: 15, description: "极速收缩-放松" },
      { type: "sustained", contractDuration: 12, relaxDuration: 5, repeats: 8, description: "耐力保持训练" },
      { type: "ladder", contractDuration: 10, relaxDuration: 3, repeats: 8, description: "进阶阶梯式收缩" },
      { type: "sustained", contractDuration: 15, relaxDuration: 5, repeats: 4, description: "极限保持" },
      { type: "quick", contractDuration: 2, relaxDuration: 3, repeats: 12, description: "收尾快速收缩" },
    ],
  },
  // Female - Beginner (5min)
  {
    id: "female-beginner",
    name: "女性初级",
    gender: "female",
    level: "beginner",
    duration: 300,
    exercises: [
      { type: "quick", contractDuration: 3, relaxDuration: 6, repeats: 10, description: "快速收缩-放松" },
      { type: "sustained", contractDuration: 5, relaxDuration: 5, repeats: 8, description: "持续收缩保持" },
      { type: "quick", contractDuration: 3, relaxDuration: 6, repeats: 10, description: "快速收缩-放松" },
    ],
  },
  // Female - Intermediate (8min)
  {
    id: "female-intermediate",
    name: "女性中级",
    gender: "female",
    level: "intermediate",
    duration: 480,
    exercises: [
      { type: "quick", contractDuration: 3, relaxDuration: 5, repeats: 12, description: "快速收缩-放松" },
      { type: "sustained", contractDuration: 8, relaxDuration: 5, repeats: 8, description: "长时间保持" },
      { type: "ladder", contractDuration: 6, relaxDuration: 4, repeats: 6, description: "阶梯式收缩" },
      { type: "quick", contractDuration: 3, relaxDuration: 5, repeats: 10, description: "收尾快速收缩" },
    ],
  },
  // Female - Advanced (12min)
  {
    id: "female-advanced",
    name: "女性高级",
    gender: "female",
    level: "advanced",
    duration: 720,
    exercises: [
      { type: "quick", contractDuration: 2, relaxDuration: 3, repeats: 15, description: "极速收缩-放松" },
      { type: "sustained", contractDuration: 12, relaxDuration: 5, repeats: 8, description: "耐力保持训练" },
      { type: "ladder", contractDuration: 10, relaxDuration: 3, repeats: 8, description: "进阶阶梯式收缩" },
      { type: "sustained", contractDuration: 15, relaxDuration: 5, repeats: 4, description: "极限保持" },
      { type: "quick", contractDuration: 2, relaxDuration: 3, repeats: 12, description: "收尾快速收缩" },
    ],
  },
  // Both - Quick Start (3min)
  {
    id: "both-quickstart",
    name: "快速入门",
    gender: "both",
    level: "beginner",
    duration: 180,
    exercises: [
      { type: "quick", contractDuration: 2, relaxDuration: 4, repeats: 15, description: "快速收缩-放松" },
      { type: "sustained", contractDuration: 5, relaxDuration: 5, repeats: 5, description: "持续保持" },
    ],
  },
  // Both - Core Strength (10min)
  {
    id: "both-core",
    name: "核心力量",
    gender: "both",
    level: "intermediate",
    duration: 600,
    exercises: [
      { type: "sustained", contractDuration: 10, relaxDuration: 5, repeats: 8, description: "长时间保持" },
      { type: "ladder", contractDuration: 8, relaxDuration: 4, repeats: 8, description: "阶梯式递增" },
      { type: "quick", contractDuration: 3, relaxDuration: 3, repeats: 15, description: "急速交替" },
    ],
  },
  // Both - Relaxation (7min)
  {
    id: "both-relaxation",
    name: "放松训练",
    gender: "both",
    level: "beginner",
    duration: 420,
    exercises: [
      { type: "sustained", contractDuration: 5, relaxDuration: 10, repeats: 8, description: "慢节奏收缩放松" },
      { type: "quick", contractDuration: 2, relaxDuration: 6, repeats: 12, description: "轻松收缩" },
      { type: "sustained", contractDuration: 5, relaxDuration: 10, repeats: 6, description: "收尾放松" },
    ],
  },
  // Both - Daily Maintenance (6min)
  {
    id: "both-daily",
    name: "日常维护",
    gender: "both",
    level: "intermediate",
    duration: 360,
    exercises: [
      { type: "quick", contractDuration: 3, relaxDuration: 5, repeats: 10, description: "标准收缩-放松" },
      { type: "sustained", contractDuration: 6, relaxDuration: 5, repeats: 8, description: "中等保持" },
      { type: "quick", contractDuration: 3, relaxDuration: 5, repeats: 10, description: "收尾收缩" },
    ],
  },
];

export function getCoursesByGender(gender: "male" | "female" | "both"): Course[] {
  return courses.filter((c) => c.gender === "both" || c.gender === gender);
}

export function getCoursesByLevel(level: "beginner" | "intermediate" | "advanced"): Course[] {
  return courses.filter((c) => c.level === level);
}

export function getCourseById(id: string): Course | undefined {
  return courses.find((c) => c.id === id);
}
