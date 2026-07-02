import { PoseLandmark, PostureIssue } from "@/types";

// MediaPipe Pose landmark indices
const LANDMARKS = {
  NOSE: 0,
  LEFT_SHOULDER: 11,
  RIGHT_SHOULDER: 12,
  LEFT_HIP: 23,
  RIGHT_HIP: 24,
  LEFT_EAR: 7,
  RIGHT_EAR: 8,
};

export function analyzePosture(landmarks: PoseLandmark[]): PostureIssue[] {
  const issues: PostureIssue[] = [];

  if (landmarks.length === 0) return issues;

  const leftShoulder = landmarks[LANDMARKS.LEFT_SHOULDER];
  const rightShoulder = landmarks[LANDMARKS.RIGHT_SHOULDER];
  const leftHip = landmarks[LANDMARKS.LEFT_HIP];
  const rightHip = landmarks[LANDMARKS.RIGHT_HIP];
  const nose = landmarks[LANDMARKS.NOSE];

  if (!leftShoulder || !rightShoulder || !leftHip || !rightHip || !nose) {
    return issues;
  }

  // Check shoulder alignment (slouching)
  const shoulderSlope = Math.abs(leftShoulder.y - rightShoulder.y);
  if (shoulderSlope > 0.08) {
    issues.push({
      type: "shoulder_tilt",
      severity: shoulderSlope > 0.15 ? "high" : "medium",
      message: "肩膀不平，请保持双肩平衡",
    });
  }

  // Check hip alignment
  const hipSlope = Math.abs(leftHip.y - rightHip.y);
  if (hipSlope > 0.08) {
    issues.push({
      type: "hip_tilt",
      severity: hipSlope > 0.15 ? "high" : "medium",
      message: "骨盆倾斜，请调整坐姿使骨盆保持水平",
    });
  }

  // Check forward head posture (head too far forward relative to shoulders)
  const shoulderMidX = (leftShoulder.x + rightShoulder.x) / 2;
  const shoulderMidY = (leftShoulder.y + rightShoulder.y) / 2;
  const headForward = Math.abs(nose.x - shoulderMidX);
  const headAbove = (nose.y - shoulderMidY);

  if (headAbove > -0.1 && headAbove < 0.15) {
    // Head is roughly at shoulder height — could be hunched
    issues.push({
      type: "forward_head",
      severity: "medium",
      message: "头部前倾，请收下巴，挺直颈部",
    });
  }

  // Check spine angle (torso lean)
  const hipMidX = (leftHip.x + rightHip.x) / 2;
  const leanAngle = Math.abs(shoulderMidX - hipMidX);
  if (leanAngle > 0.1) {
    issues.push({
      type: "spine_lean",
      severity: leanAngle > 0.2 ? "high" : "medium",
      message: "身体倾斜，请保持脊柱直立",
    });
  }

  // Shoulder rounding (if shoulders are very close together relative to hips)
  const shoulderWidth = Math.abs(leftShoulder.x - rightShoulder.x);
  const hipWidth = Math.abs(leftHip.x - rightHip.x);
  if (shoulderWidth < hipWidth * 0.8) {
    issues.push({
      type: "rounded_shoulders",
      severity: "low",
      message: "圆肩，请打开胸腔，向后收紧肩胛骨",
    });
  }

  return issues;
}

export function calculatePostureScore(issues: PostureIssue[]): number {
  if (issues.length === 0) return 100;
  let score = 100;
  for (const issue of issues) {
    switch (issue.severity) {
      case "high":
        score -= 20;
        break;
      case "medium":
        score -= 10;
        break;
      case "low":
        score -= 5;
        break;
    }
  }
  return Math.max(0, score);
}
