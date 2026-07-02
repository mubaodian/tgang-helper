import { TrainingRecord, DailyStats } from "@/types";

const STORAGE_KEY = "tgang-records";

function getAllRecords(): TrainingRecord[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as TrainingRecord[];
  } catch {
    return [];
  }
}

function saveAllRecords(records: TrainingRecord[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function addRecord(record: TrainingRecord): void {
  const records = getAllRecords();
  records.push(record);
  saveAllRecords(records);
}

export function getRecordsByDate(date: string): TrainingRecord[] {
  return getAllRecords().filter((r) => r.date === date);
}

export function getRecordsByDateRange(startDate: string, endDate: string): TrainingRecord[] {
  return getAllRecords().filter((r) => r.date >= startDate && r.date <= endDate);
}

export function getTodaysRecords(): TrainingRecord[] {
  const today = new Date().toISOString().split("T")[0];
  return getRecordsByDate(today);
}

export function getAllTrainingRecords(): TrainingRecord[] {
  return getAllRecords().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
}

export function getDailyStats(days: number = 30): DailyStats[] {
  const records = getAllRecords();
  const statsMap: Record<string, { totalDuration: number; sessionsCompleted: number; postureScores: number[] }> = {};

  const now = new Date();
  for (let i = 0; i < days; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split("T")[0];
    statsMap[key] = { totalDuration: 0, sessionsCompleted: 0, postureScores: [] };
  }

  for (const r of records) {
    if (statsMap[r.date]) {
      statsMap[r.date].totalDuration += r.duration;
      statsMap[r.date].sessionsCompleted += 1;
      if (r.postureScore !== undefined) {
        statsMap[r.date].postureScores.push(r.postureScore);
      }
    }
  }

  return Object.entries(statsMap)
    .map(([date, data]) => ({
      date,
      totalDuration: data.totalDuration,
      sessionsCompleted: data.sessionsCompleted,
      avgPostureScore:
        data.postureScores.length > 0
          ? data.postureScores.reduce((a, b) => a + b, 0) / data.postureScores.length
          : null,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getStreak(): number {
  const stats = getDailyStats(365);
  let streak = 0;
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  // Check if trained today or yesterday to start streak
  const todayStats = stats.find((s) => s.date === today);
  const yesterdayStats = stats.find((s) => s.date === yesterday);

  if (!todayStats || todayStats.sessionsCompleted === 0) {
    if (!yesterdayStats || yesterdayStats.sessionsCompleted === 0) return 0;
    // Start counting from yesterday
    streak = 1;
  } else {
    streak = 1;
  }

  // Count backwards
  for (let i = 1; i < 365; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split("T")[0];
    const dayStats = stats.find((s) => s.date === key);
    if (dayStats && dayStats.sessionsCompleted > 0) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}
