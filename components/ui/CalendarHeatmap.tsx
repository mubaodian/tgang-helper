"use client";

import { useMemo } from "react";
import { DailyStats } from "@/types";

interface CalendarHeatmapProps {
  stats: DailyStats[];
}

export default function CalendarHeatmap({ stats }: CalendarHeatmapProps) {
  const { weeks, monthLabel } = useMemo(() => {
    const now = new Date();
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).getDay();

    const statsMap = new Map(stats.map((s) => [s.date, s]));

    const days: { date: string; day: number; duration: number; completed: boolean }[] = [];

    for (let i = 1; i <= daysInMonth; i++) {
      const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
      const dayStats = statsMap.get(date);
      days.push({
        date,
        day: i,
        duration: dayStats?.totalDuration || 0,
        completed: (dayStats?.sessionsCompleted || 0) > 0,
      });
    }

    // Pad with empty cells for day alignment
    const paddedDays = [...Array(firstDay).fill(null), ...days];

    const weeks: typeof paddedDays[] = [];
    for (let i = 0; i < paddedDays.length; i += 7) {
      weeks.push(paddedDays.slice(i, i + 7));
    }

    let label = `${now.getFullYear()}年${now.getMonth() + 1}月`;
    return { weeks, monthLabel: label };
  }, [stats]);

  const getColor = (duration: number, completed: boolean) => {
    if (!completed) return "bg-gray-100";
    if (duration >= 600) return "bg-green-500";
    if (duration >= 300) return "bg-green-400";
    if (duration >= 180) return "bg-green-300";
    return "bg-green-200";
  };

  const dayLabels = ["日", "一", "二", "三", "四", "五", "六"];

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h3 className="font-bold text-gray-700 mb-3">{monthLabel}</h3>
      <div className="flex gap-1">
        {/* Day labels */}
        <div className="flex flex-col gap-1 mr-1">
          {dayLabels.map((d) => (
            <div key={d} className="w-5 h-5 flex items-center justify-center text-[10px] text-gray-400">
              {d}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="flex gap-1 flex-1">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1 flex-1">
              {week.map((day, di) => (
                <div
                  key={`${wi}-${di}`}
                  className={`w-full aspect-square rounded-sm ${day ? getColor(day.duration, day.completed) : "bg-transparent"}`}
                  title={day ? `${day.date}: ${Math.floor(day.duration / 60)}分钟` : ""}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-3 text-xs text-gray-400">
        <span>少</span>
        <div className="w-3 h-3 rounded-sm bg-gray-100" />
        <div className="w-3 h-3 rounded-sm bg-green-200" />
        <div className="w-3 h-3 rounded-sm bg-green-300" />
        <div className="w-3 h-3 rounded-sm bg-green-400" />
        <div className="w-3 h-3 rounded-sm bg-green-500" />
        <span>多</span>
      </div>
    </div>
  );
}
