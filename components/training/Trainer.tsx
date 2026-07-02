"use client";

import { useEffect } from "react";
import { Course, SessionState } from "@/types";
import { useTraining } from "@/hooks/useTraining";
import { usePoseDetection } from "@/hooks/usePoseDetection";
import BreathingCircle from "@/components/ui/BreathingCircle";
import PoseGuide from "@/components/ui/PoseGuide";
import TimerRing from "@/components/ui/TimerRing";
import CameraView from "@/components/ui/CameraView";
import ActionPhase from "./ActionPhase";
import RestPhase from "./RestPhase";

interface TrainerProps {
  course: Course;
  onComplete: () => void;
  onExit: () => void;
}

export default function Trainer({ course, onComplete, onExit }: TrainerProps) {
  const {
    training,
    currentExercise,
    totalExercises,
    start,
    pause,
    resume,
    stop,
  } = useTraining(course, onComplete);

  const poseDetection = usePoseDetection();

  // Start training immediately on mount
  useEffect(() => {
    start();
    return () => stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progressPercent =
    course.duration > 0
      ? ((course.duration - training.sessionTimeLeft) / course.duration) * 100
      : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pb-24">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <button
          onClick={() => {
            stop();
            poseDetection.stop();
            onExit();
          }}
          className="text-gray-500 hover:text-gray-700 flex items-center gap-1"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          退出
        </button>
        <h1 className="font-bold text-gray-800">{course.name}</h1>
        <div className="w-10" />
      </div>

      {/* Progress bar */}
      <div className="px-4 mb-6">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex justify-between mt-1 text-xs text-gray-400">
          <span>
            组 {training.currentExerciseIndex + 1}/{totalExercises}
          </span>
          <span>{Math.floor(training.sessionTimeLeft / 60)}:{(training.sessionTimeLeft % 60).toString().padStart(2, "0")}</span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col items-center px-4">
        {training.state === "countdown" && (
          <div className="flex flex-col items-center gap-8 mt-8">
            <h2 className="text-xl font-bold text-gray-700">准备开始</h2>
            <div className="text-8xl font-bold text-primary-500 animate-pulse">
              {training.exerciseTimeLeft > 0 ? training.exerciseTimeLeft : "开始!"}
            </div>
          </div>
        )}

        {training.state === "exercise" && (
          <ActionPhase
            phase={training.phase}
            exerciseTimeLeft={training.exerciseTimeLeft}
            currentRepeat={training.currentRepeat}
            totalRepeats={currentExercise?.repeats || 0}
            exerciseType={currentExercise?.type || "quick"}
          />
        )}

        {training.state === "rest" && (
          <RestPhase
            exerciseTimeLeft={training.exerciseTimeLeft}
            nextExerciseIndex={training.currentExerciseIndex}
            totalExercises={totalExercises}
          />
        )}

        {training.state === "completed" && (
          <div className="flex flex-col items-center gap-6 mt-12">
            <div className="text-6xl">🎉</div>
            <h2 className="text-2xl font-bold text-gray-800">训练完成!</h2>
            <p className="text-gray-500">太棒了，你完成了{course.name}训练</p>
            <button
              onClick={onComplete}
              className="mt-4 px-8 py-3 bg-primary-500 text-white rounded-xl font-bold hover:bg-primary-600 transition-colors"
            >
              查看结果
            </button>
          </div>
        )}
      </div>

      {/* Pose detection (collapsible) */}
      <div className="mx-4 mt-6">
        <CameraView
          isActive={poseDetection.isActive}
          isStarting={poseDetection.isStarting}
          statusMessage={poseDetection.statusMessage}
          onStart={poseDetection.start}
          onStop={poseDetection.stop}
          setVideoRef={poseDetection.setVideoRef}
          setCanvasRef={poseDetection.setCanvasRef}
          score={poseDetection.score}
          error={poseDetection.error}
          isModelLoaded={poseDetection.isModelLoaded}
        />
      </div>
    </div>
  );
}
