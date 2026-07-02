"use client";

import { useEffect, useState } from "react";
import { TrainingRecord, DailyStats } from "@/types";
import { getAllTrainingRecords, getDailyStats, getStreak } from "@/lib/storage";
import CalendarHeatmap from "@/components/ui/CalendarHeatmap";
import StatsCharts from "@/components/ui/StatsCharts";

export default function HistoryPage() {
  const [records, setRecords] = useState<TrainingRecord[]>([]);
  const [stats, setStats] = useState<DailyStats[]>([]);
  const [streak, setStreak] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setRecords(getAllTrainingRecords());
    setStats(getDailyStats(60));
    setStreak(getStreak());
  }, []);

  if (!mounted) {
    return (
      <div className="p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">训练记录</h1>
        <div className="animate-pulse space-y-4">
          <div className="bg-gray-200 rounded-xl h-48" />
          <div className="bg-gray-200 rounded-xl h-48" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">训练记录</h1>
      <p className="text-gray-500 text-sm mb-6">
        连续训练 <span className="font-bold text-primary-600">{streak}</span> 天
      </p>

      {/* Calendar heatmap */}
      <div className="mb-6">
        <CalendarHeatmap stats={stats} />
      </div>

      {/* Stats charts */}
      <div className="mb-6">
        <StatsCharts stats={stats} />
      </div>

      {/* Training log */}
      <h2 className="font-bold text-gray-700 mb-3">训练日志</h2>
      {records.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <svg className="w-12 h-12 mx-auto mb-2 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <p className="text-sm">还没有训练记录</p>
          <p className="text-xs mt-1">开始你的第一次训练吧!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {records.slice(0, 30).map((record) => (
            <div
              key={record.id}
              className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex items-center justify-between"
            >
              <div>
                <div className="font-medium text-gray-800 text-sm">
                  {record.courseName}
                </div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {record.date}
                  {!record.completed && (
                    <span className="ml-2 text-yellow-500">未完成</span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-gray-700">
                  {Math.floor(record.duration / 60)} 分钟
                </div>
                {record.postureScore !== undefined && (
                  <div className="text-xs text-green-500">
                    姿势: {record.postureScore}分
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
