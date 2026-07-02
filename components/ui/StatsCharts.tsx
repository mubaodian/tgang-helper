"use client";

import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { DailyStats } from "@/types";

interface StatsChartsProps {
  stats: DailyStats[];
}

export default function StatsCharts({ stats }: StatsChartsProps) {
  const chartData = useMemo(() => {
    return stats
      .filter((s) => s.sessionsCompleted > 0)
      .slice(-14)
      .map((s) => ({
        date: s.date.slice(5),
        minutes: Math.round(s.totalDuration / 60),
        sessions: s.sessionsCompleted,
      }));
  }, [stats]);

  const weeklyMinutes = useMemo(() => {
    const total = stats
      .slice(-7)
      .reduce((sum, s) => sum + s.totalDuration, 0);
    return Math.round(total / 60);
  }, [stats]);

  const totalSessionsThisWeek = useMemo(() => {
    return stats.slice(-7).reduce((sum, s) => sum + s.sessionsCompleted, 0);
  }, [stats]);

  if (chartData.length === 0) {
    return (
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-700 mb-3">训练统计</h3>
        <p className="text-gray-400 text-sm text-center py-8">暂无训练数据</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h3 className="font-bold text-gray-700 mb-3">训练统计</h3>

      {/* Weekly summary */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-lg font-bold text-blue-600">{weeklyMinutes}</div>
          <div className="text-xs text-blue-500">本周训练分钟</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-3">
          <div className="text-lg font-bold text-purple-600">{totalSessionsThisWeek}</div>
          <div className="text-xs text-purple-500">本周训练次数</div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10 }}
              stroke="#94a3b8"
            />
            <YAxis
              tick={{ fontSize: 10 }}
              stroke="#94a3b8"
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                fontSize: 12,
                borderRadius: 8,
                border: "1px solid #e2e8f0",
              }}
              formatter={(value: number) => [`${value} 分钟`, "训练时长"]}
            />
            <Bar dataKey="minutes" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
