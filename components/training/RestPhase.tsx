"use client";

import TimerRing from "@/components/ui/TimerRing";

interface RestPhaseProps {
  exerciseTimeLeft: number;
  nextExerciseIndex: number;
  totalExercises: number;
}

export default function RestPhase({
  exerciseTimeLeft,
  nextExerciseIndex,
  totalExercises,
}: RestPhaseProps) {
  return (
    <div className="flex flex-col items-center gap-6 mt-8">
      <h2 className="text-xl font-bold text-gray-700">休息一下</h2>
      <p className="text-gray-500 text-sm">
        下一组: {nextExerciseIndex + 1}/{totalExercises}
      </p>
      <TimerRing
        total={3}
        remaining={exerciseTimeLeft}
        size={140}
        label="休息"
      />
      <div className="mt-4 text-center">
        <p className="text-gray-400 text-sm">深呼吸，放松身体</p>
        <div className="mt-4 w-12 h-12 mx-auto rounded-full bg-green-100 flex items-center justify-center animate-pulse-soft">
          <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>
    </div>
  );
}
