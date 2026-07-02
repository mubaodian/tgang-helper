"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Course, Gender, Level } from "@/types";
import { courses } from "@/lib/courses";
import { getTodaysRecords, getStreak } from "@/lib/storage";
import CourseCard from "@/components/ui/CourseCard";

export default function HomePage() {
  const router = useRouter();
  const [genderFilter, setGenderFilter] = useState<"male" | "female" | "all">("all");
  const [levelFilter, setLevelFilter] = useState<Level | "all">("all");
  const [streak, setStreak] = useState(0);
  const [todayMinutes, setTodayMinutes] = useState(0);
  const [todaySessions, setTodaySessions] = useState(0);

  useEffect(() => {
    const records = getTodaysRecords();
    const completed = records.filter((r) => r.completed);
    setTodaySessions(completed.length);
    setTodayMinutes(Math.floor(completed.reduce((sum, r) => sum + r.duration, 0) / 60));
    setStreak(getStreak());
  }, []);

  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      if (genderFilter !== "all") {
        if (c.gender !== "both" && c.gender !== genderFilter) return false;
      }
      if (levelFilter !== "all" && c.level !== levelFilter) return false;
      return true;
    });
  }, [genderFilter, levelFilter]);

  const handleCourseClick = (course: Course) => {
    router.push(`/train/${course.id}`);
  };

  const genderTabs = [
    { key: "all" as const, label: "全部" },
    { key: "male" as const, label: "男性" },
    { key: "female" as const, label: "女性" },
  ];

  const levelTabs = [
    { key: "all" as const, label: "全部" },
    { key: "beginner" as const, label: "初级" },
    { key: "intermediate" as const, label: "中级" },
    { key: "advanced" as const, label: "高级" },
  ];

  return (
    <div className="p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">提肛助手</h1>
        <p className="text-gray-500 text-sm mt-1">科学盆底肌训练，健康每一天</p>
      </div>

      {/* Daily stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-primary-600">{streak}</div>
          <div className="text-xs text-gray-500 mt-1">连续天数</div>
        </div>
        <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-green-600">{todayMinutes}</div>
          <div className="text-xs text-gray-500 mt-1">今日分钟</div>
        </div>
        <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-purple-600">{todaySessions}</div>
          <div className="text-xs text-gray-500 mt-1">完成训练</div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-4">
        <div className="flex gap-1 mb-3">
          {genderTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setGenderFilter(tab.key)}
              className={`flex-1 py-1.5 px-2 text-sm rounded-lg font-medium transition-colors ${
                genderFilter === tab.key
                  ? "bg-primary-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          {levelTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setLevelFilter(tab.key)}
              className={`flex-1 py-1.5 px-2 text-sm rounded-lg font-medium transition-colors ${
                levelFilter === tab.key
                  ? "bg-primary-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Course grid */}
      <h2 className="font-bold text-gray-700 mb-3">训练课程</h2>
      <div className="grid gap-3">
        {filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onClick={handleCourseClick}
          />
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          没有匹配的课程
        </div>
      )}
    </div>
  );
}
