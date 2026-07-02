"use client";

import { TrainingPhase, ExerciseType } from "@/types";
import BreathingCircle from "@/components/ui/BreathingCircle";
import PoseGuide from "@/components/ui/PoseGuide";
import TimerRing from "@/components/ui/TimerRing";

interface ActionPhaseProps {
  phase: TrainingPhase;
  exerciseTimeLeft: number;
  currentRepeat: number;
  totalRepeats: number;
  exerciseType: ExerciseType;
}

export default function ActionPhase({
  phase,
  exerciseTimeLeft,
  currentRepeat,
  totalRepeats,
  exerciseType,
}: ActionPhaseProps) {
  const phaseLabel = phase === "contract" ? "收缩" : "放松";

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      {/* Phase indicator */}
      <div className="flex items-center gap-4">
        <span
          className={`text-lg font-bold px-4 py-1 rounded-full ${
            phase === "contract"
              ? "bg-blue-100 text-blue-600"
              : "bg-green-100 text-green-600"
          }`}
        >
          {phaseLabel}
        </span>
        <span className="text-sm text-gray-500">
          第 {currentRepeat + 1}/{totalRepeats} 次
        </span>
      </div>

      {/* Breathing circle */}
      <BreathingCircle
        phase={phase}
        duration={exerciseTimeLeft}
        size={220}
      />

      {/* Timer */}
      <TimerRing
        total={phase === "contract" ? exerciseTimeLeft + 1 : exerciseTimeLeft}
        remaining={exerciseTimeLeft}
        label={phaseLabel}
      />

      {/* Posture guide */}
      <div className="mt-2">
        <PoseGuide exerciseType={exerciseType} size={140} />
      </div>
    </div>
  );
}
