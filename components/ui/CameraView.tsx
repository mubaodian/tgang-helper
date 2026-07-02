"use client";

interface CameraViewProps {
  isActive: boolean;
  isStarting: boolean;
  statusMessage: string;
  onStart: () => void;
  onStop: () => void;
  setVideoRef: (el: HTMLVideoElement | null) => void;
  setCanvasRef: (el: HTMLCanvasElement | null) => void;
  score: number | null;
  error: string | null;
  isModelLoaded: boolean;
}

export default function CameraView({
  isActive,
  isStarting,
  statusMessage,
  onStart,
  onStop,
  setVideoRef,
  setCanvasRef,
  score,
  error,
  isModelLoaded,
}: CameraViewProps) {
  const showVideoArea = isActive || isStarting;

  const getButtonText = () => {
    if (isActive) return "关闭检测";
    if (isStarting) return "初始化中...";
    return "开启检测";
  };

  const isButtonDisabled = isStarting;

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">姿势检测</label>
          {isActive && score !== null && (
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                score >= 80
                  ? "bg-green-100 text-green-700"
                  : score >= 60
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              评分: {score}
            </span>
          )}
        </div>
        <button
          onClick={isActive ? onStop : onStart}
          disabled={isButtonDisabled}
          className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors ${
            isActive
              ? "bg-red-100 text-red-600 hover:bg-red-200"
              : "bg-primary-100 text-primary-600 hover:bg-primary-200"
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isStarting && (
            <span className="inline-block mr-1">
              <svg className="animate-spin h-3 w-3 inline" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </span>
          )}
          {getButtonText()}
        </button>
      </div>

      {error && (
        <div className="mb-2 p-2 rounded-lg bg-red-50 text-red-600 text-xs">
          {error}
        </div>
      )}

      <div
        className={`relative rounded-xl overflow-hidden bg-gray-900 ${
          showVideoArea ? "aspect-video" : "h-16"
        }`}
      >
        {/* Camera video feed */}
        <video
          ref={setVideoRef}
          className={`absolute inset-0 w-full h-full object-cover ${isActive ? "" : "invisible"}`}
          playsInline
          muted
        />

        {/* Pose landmarks canvas overlay */}
        <canvas
          ref={setCanvasRef}
          className="absolute inset-0 w-full h-full"
        />

        {/* Placeholder / loading states */}
        {!isActive && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 text-sm z-10">
            {isStarting ? (
              <>
                <svg className="animate-spin h-6 w-6 mb-2 text-primary-400" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>{statusMessage || "正在启动..."}</span>
              </>
            ) : (
              <span>开启摄像头进行姿势检测（可选）</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
