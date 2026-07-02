"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Course, ExerciseStep, SessionState, TrainingPhase } from "@/types";
import { useSpeech } from "./useSpeech";

interface TrainingState {
  state: SessionState;
  phase: TrainingPhase;
  currentExerciseIndex: number;
  currentRepeat: number;
  exerciseTimeLeft: number;
  sessionTimeLeft: number;
  isContracting: boolean;
}

export function useTraining(course: Course, onComplete: () => void) {
  const { speak, cancel, supported: speechSupported } = useSpeech();

  const [training, setTraining] = useState<TrainingState>({
    state: "countdown",
    phase: "relax",
    currentExerciseIndex: 0,
    currentRepeat: 0,
    exerciseTimeLeft: 3, // countdown starts at 3
    sessionTimeLeft: course.duration,
    isContracting: false,
  });

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const tick = useCallback(() => {
    setTraining((prev) => {
      if (prev.state === "completed") return prev;

      const newState = { ...prev };
      newState.exerciseTimeLeft -= 1;
      newState.sessionTimeLeft -= 1;

      if (newState.sessionTimeLeft <= 0) {
        return { ...newState, state: "completed" as SessionState, sessionTimeLeft: 0 };
      }

      if (newState.exerciseTimeLeft <= 0) {
        // Transition to next phase
        if (prev.state === "countdown") {
          // Start first exercise
          const ex = course.exercises[0];
          return {
            ...newState,
            state: "exercise",
            phase: "contract",
            currentExerciseIndex: 0,
            currentRepeat: 0,
            exerciseTimeLeft: ex.contractDuration,
            isContracting: true,
          };
        }

        if (prev.state === "exercise") {
          if (prev.isContracting) {
            // Switch to relax
            const ex = course.exercises[prev.currentExerciseIndex];
            return {
              ...newState,
              phase: "relax",
              exerciseTimeLeft: ex.relaxDuration,
              isContracting: false,
            };
          } else {
            // End of one repeat
            const ex = course.exercises[prev.currentExerciseIndex];
            const nextRepeat = prev.currentRepeat + 1;
            if (nextRepeat < ex.repeats) {
              // More repeats
              return {
                ...newState,
                phase: "contract",
                currentRepeat: nextRepeat,
                exerciseTimeLeft: ex.contractDuration,
                isContracting: true,
              };
            } else {
              // Move to next exercise or completed
              const nextExIndex = prev.currentExerciseIndex + 1;
              if (nextExIndex >= course.exercises.length) {
                return { ...newState, state: "completed", sessionTimeLeft: 0 };
              }
              const nextEx = course.exercises[nextExIndex];
              return {
                ...newState,
                state: "rest",
                currentExerciseIndex: nextExIndex,
                currentRepeat: 0,
                exerciseTimeLeft: 3, // 3-second rest
                isContracting: false,
              };
            }
          }
        }

        if (prev.state === "rest") {
          // Start next exercise
          const ex = course.exercises[prev.currentExerciseIndex];
          return {
            ...newState,
            state: "exercise",
            phase: "contract",
            exerciseTimeLeft: ex.contractDuration,
            isContracting: true,
          };
        }
      }

      return newState;
    });
  }, [course]);

  // Voice prompts
  useEffect(() => {
    if (!speechSupported) return;

    if (training.state === "countdown" && training.exerciseTimeLeft <= 3 && training.exerciseTimeLeft > 0) {
      speak(`${training.exerciseTimeLeft}`);
    } else if (training.state === "countdown" && training.exerciseTimeLeft === 0) {
      speak("开始训练");
    } else if (training.state === "exercise") {
      if (training.isContracting && training.exerciseTimeLeft === course.exercises[training.currentExerciseIndex]?.contractDuration) {
        speak("收缩");
      } else if (!training.isContracting && training.exerciseTimeLeft === course.exercises[training.currentExerciseIndex]?.relaxDuration) {
        speak("放松");
      }
    } else if (training.state === "rest") {
      if (training.exerciseTimeLeft === 3) {
        speak("休息一下");
      }
    } else if (training.state === "completed") {
      speak("训练完成，太棒了！");
    }
  }, [training.state, training.exerciseTimeLeft, training.isContracting, training.currentExerciseIndex, speak, speechSupported, course.exercises]);

  // Completed handler
  useEffect(() => {
    if (training.state === "completed") {
      clearTimer();
      // Small delay for the completion voice
      const timeout = setTimeout(() => onCompleteRef.current(), 1500);
      return () => clearTimeout(timeout);
    }
  }, [training.state, clearTimer]);

  const start = useCallback(() => {
    clearTimer();
    timerRef.current = setInterval(tick, 1000);
  }, [tick, clearTimer]);

  const pause = useCallback(() => {
    clearTimer();
  }, [clearTimer]);

  const resume = useCallback(() => {
    if (training.state === "completed" || training.state === "idle") return;
    clearTimer();
    timerRef.current = setInterval(tick, 1000);
  }, [tick, clearTimer, training.state]);

  const stop = useCallback(() => {
    clearTimer();
    cancel();
  }, [clearTimer, cancel]);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const currentExercise: ExerciseStep | null =
    training.state === "exercise"
      ? course.exercises[training.currentExerciseIndex] || null
      : null;

  const totalExercises = course.exercises.length;

  return {
    training,
    currentExercise,
    totalExercises,
    start,
    pause,
    resume,
    stop,
  };
}
