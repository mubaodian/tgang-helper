"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { PoseLandmark, PostureIssue } from "@/types";
import { getPoseLandmarker } from "@/lib/pose-detector";
import { analyzePosture, calculatePostureScore } from "@/lib/posture-analysis";

interface PoseDetectionState {
  isActive: boolean;
  isStarting: boolean;
  isModelLoaded: boolean;
  statusMessage: string;
  landmarks: PoseLandmark[] | null;
  issues: PostureIssue[];
  score: number | null;
  error: string | null;
}

export function usePoseDetection() {
  const [state, setState] = useState<PoseDetectionState>({
    isActive: false,
    isStarting: false,
    isModelLoaded: false,
    statusMessage: "",
    landmarks: null,
    issues: [],
    score: null,
    error: null,
  });

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(0);

  const setVideoRef = useCallback((el: HTMLVideoElement | null) => {
    videoRef.current = el;
  }, []);

  const setCanvasRef = useCallback((el: HTMLCanvasElement | null) => {
    canvasRef.current = el;
  }, []);

  const stopCamera = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = 0;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.srcObject = null;
    }
  }, []);

  const detectPose = useCallback(async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState < 2) {
      animFrameRef.current = requestAnimationFrame(detectPose);
      return;
    }

    const now = performance.now();
    if (now - lastFrameTimeRef.current < 100) {
      animFrameRef.current = requestAnimationFrame(detectPose);
      return;
    }
    lastFrameTimeRef.current = now;

    try {
      const poseLandmarker = await getPoseLandmarker();
      const result = poseLandmarker.detectForVideo(video, now);

      if (result.landmarks && result.landmarks.length > 0) {
        const rawLandmarks = result.landmarks[0];
        const landmarks: PoseLandmark[] = rawLandmarks.map((lm) => ({
          x: lm.x,
          y: lm.y,
          z: lm.z,
          visibility: lm.visibility,
        }));

        const issues = analyzePosture(landmarks);
        const score = calculatePostureScore(issues);

        setState((prev) => ({
          ...prev,
          landmarks,
          issues,
          score,
          error: null,
        }));

        drawLandmarks(canvas, landmarks, video.videoWidth, video.videoHeight);
      }
    } catch {
      // Pose detection can fail on individual frames, ignore
    }

    animFrameRef.current = requestAnimationFrame(detectPose);
  }, []);

  const start = useCallback(async () => {
    stopCamera();

    setState((prev) => ({
      ...prev,
      isStarting: true,
      isActive: false,
      error: null,
      statusMessage: "正在初始化...",
    }));

    if (!videoRef.current) {
      setState((prev) => ({
        ...prev,
        isStarting: false,
        error: "摄像头组件未就绪，请稍后重试",
      }));
      return;
    }

    try {
      // Step 1: Load MediaPipe model
      setState((prev) => ({ ...prev, statusMessage: "正在下载姿势检测模型..." }));
      console.log("[PoseDetection] Loading MediaPipe PoseLandmarker...");
      await getPoseLandmarker();
      console.log("[PoseDetection] Model loaded");
      setState((prev) => ({ ...prev, isModelLoaded: true, statusMessage: "正在启动摄像头..." }));

      // Step 2: Request camera
      console.log("[PoseDetection] Requesting camera...");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 640, height: 480 },
      });
      streamRef.current = stream;
      console.log("[PoseDetection] Camera acquired");

      // Step 3: Start video playback
      const video = videoRef.current;
      video.srcObject = stream;
      video.playsInline = true;
      await video.play();
      console.log("[PoseDetection] Video playing, starting detection loop");

      setState((prev) => ({
        ...prev,
        isActive: true,
        isStarting: false,
        statusMessage: "",
      }));

      lastFrameTimeRef.current = 0;
      detectPose();
    } catch (err) {
      console.error("[PoseDetection] Start failed:", err);

      if (err instanceof DOMException && err.name === "NotAllowedError") {
        setState((prev) => ({
          ...prev,
          isStarting: false,
          isActive: false,
          error: "摄像头权限被拒绝，请在浏览器设置中允许访问摄像头",
        }));
      } else if (err instanceof Error && err.message.includes("Failed to fetch")) {
        setState((prev) => ({
          ...prev,
          isStarting: false,
          isActive: false,
          error: "无法下载姿势检测模型，请检查网络连接后刷新重试",
        }));
      } else {
        setState((prev) => ({
          ...prev,
          isStarting: false,
          isActive: false,
          error: `启动失败: ${err instanceof Error ? err.message : "未知错误"}`,
        }));
      }
    }
  }, [stopCamera, detectPose]);

  const stop = useCallback(() => {
    stopCamera();
    setState((prev) => ({
      ...prev,
      isActive: false,
      isStarting: false,
      landmarks: null,
      issues: [],
      score: null,
      statusMessage: "",
    }));
  }, [stopCamera]);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  return {
    ...state,
    start,
    stop,
    setVideoRef,
    setCanvasRef,
  };
}

function drawLandmarks(
  canvas: HTMLCanvasElement,
  landmarks: PoseLandmark[],
  videoWidth: number,
  videoHeight: number
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const scaleX = canvas.width / videoWidth;
  const scaleY = canvas.height / videoHeight;

  const connections = [
    [11, 12],
    [11, 23], [12, 24],
    [23, 24],
    [0, 11], [0, 12],
  ];

  ctx.strokeStyle = "#60a5fa";
  ctx.lineWidth = 2;

  for (const [i, j] of connections) {
    if (landmarks[i] && landmarks[j]) {
      ctx.beginPath();
      ctx.moveTo(landmarks[i].x * videoWidth * scaleX, landmarks[i].y * videoHeight * scaleY);
      ctx.lineTo(landmarks[j].x * videoWidth * scaleX, landmarks[j].y * videoHeight * scaleY);
      ctx.stroke();
    }
  }

  landmarks.forEach((lm) => {
    const x = lm.x * videoWidth * scaleX;
    const y = lm.y * videoHeight * scaleY;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, 2 * Math.PI);
    ctx.fillStyle = "#3b82f6";
    ctx.fill();
  });
}
