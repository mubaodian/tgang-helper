export type Gender = "male" | "female" | "both";

export type Level = "beginner" | "intermediate" | "advanced";

export type ExerciseType = "quick" | "sustained" | "ladder";

export type TrainingPhase = "contract" | "relax" | "hold";

export type SessionState =
  | "idle"
  | "countdown"
  | "exercise"
  | "rest"
  | "completed";

export interface ExerciseStep {
  type: ExerciseType;
  contractDuration: number;
  relaxDuration: number;
  repeats: number;
  description: string;
}

export interface Course {
  id: string;
  name: string;
  gender: Gender;
  level: Level;
  duration: number;
  exercises: ExerciseStep[];
}

export interface TrainingRecord {
  id: string;
  date: string;
  courseId: string;
  courseName: string;
  duration: number;
  completed: boolean;
  postureScore?: number;
}

export interface PostureIssue {
  type: string;
  severity: "low" | "medium" | "high";
  message: string;
}

export interface PoseLandmark {
  x: number;
  y: number;
  z: number;
  visibility?: number;
}

export interface DailyStats {
  date: string;
  totalDuration: number;
  sessionsCompleted: number;
  avgPostureScore: number | null;
}
