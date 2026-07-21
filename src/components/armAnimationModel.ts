export const ARM_FPS = 24;
export const ARM_DURATION_FRAMES = 96;

export type JointName = "shoulder" | "elbow" | "wrist";
export type EditablePart = "root" | JointName;
export type InterpolationMode = "linear" | "easeInOut";

export interface JointTransform {
  rotateX: number;
  rotateY: number;
  rotateZ: number;
}

export interface ArmRigPose {
  root: {
    x: number;
    y: number;
    scale: number;
    rotateZ: number;
  };
  shoulder: JointTransform;
  elbow: JointTransform;
  wrist: JointTransform;
  grip: number;
  book: {
    x: number;
    y: number;
    rotateZ: number;
    scale: number;
    visible: number;
    attached: boolean;
  };
}

export interface AnimationKeyframe {
  id: string;
  frame: number;
  label: string;
  interpolation: InterpolationMode;
  pose: ArmRigPose;
}

const joint = (rotateZ = 0, rotateX = 0, rotateY = 0): JointTransform => ({
  rotateX,
  rotateY,
  rotateZ,
});

export const DEFAULT_ARM_KEYFRAMES: AnimationKeyframe[] = [
  {
    id: "rest",
    frame: 0,
    label: "Rest",
    interpolation: "easeInOut",
    pose: {
      root: { x: 102, y: 54, scale: 1.06, rotateZ: 72 },
      shoulder: joint(4, 0, -4),
      elbow: joint(26, 0, 0),
      wrist: joint(-18, 0, 0),
      grip: 24,
      book: { x: -184, y: -244, rotateZ: -24, scale: 0.62, visible: 0, attached: false },
    },
  },
  {
    id: "flight-a",
    frame: 16,
    label: "Book enters",
    interpolation: "easeInOut",
    pose: {
      root: { x: 108, y: 46, scale: 1.06, rotateZ: 68 },
      shoulder: joint(2, 0, -3),
      elbow: joint(22, 0, 0),
      wrist: joint(-14, 0, 0),
      grip: 18,
      book: { x: -90, y: -220, rotateZ: 14, scale: 0.64, visible: 1, attached: false },
    },
  },
  {
    id: "rise",
    frame: 28,
    label: "Reach",
    interpolation: "easeInOut",
    pose: {
      root: { x: 128, y: -68, scale: 1.03, rotateZ: -54 },
      shoulder: joint(-6, -4, -8),
      elbow: joint(-6, 0, 6),
      wrist: joint(8, 0, 5),
      grip: 8,
      book: { x: 2, y: -72, rotateZ: 58, scale: 0.66, visible: 1, attached: false },
    },
  },
  {
    id: "catch",
    frame: 38,
    label: "Edge catch",
    interpolation: "easeInOut",
    pose: {
      root: { x: 154, y: -92, scale: 1, rotateZ: -102 },
      shoulder: joint(-4, -7, -10),
      elbow: joint(-18, 2, 9),
      wrist: joint(16, -3, 8),
      grip: 62,
      book: { x: 2, y: -8, rotateZ: 28, scale: 0.64, visible: 1, attached: true },
    },
  },
  {
    id: "absorb",
    frame: 45,
    label: "Absorb",
    interpolation: "easeInOut",
    pose: {
      root: { x: 148, y: -78, scale: 1, rotateZ: -96 },
      shoulder: joint(-1, -4, -7),
      elbow: joint(-12, 0, 6),
      wrist: joint(11, 0, 5),
      grip: 82,
      book: { x: 2, y: -8, rotateZ: 24, scale: 0.64, visible: 1, attached: true },
    },
  },
  {
    id: "return",
    frame: 70,
    label: "Return",
    interpolation: "easeInOut",
    pose: {
      root: { x: 116, y: 14, scale: 1.04, rotateZ: 54 },
      shoulder: joint(3, 0, -4),
      elbow: joint(18, 0, 2),
      wrist: joint(-10, 0, 0),
      grip: 78,
      book: { x: 1, y: -6, rotateZ: 14, scale: 0.64, visible: 1, attached: true },
    },
  },
  {
    id: "loop",
    frame: 95,
    label: "Reset",
    interpolation: "easeInOut",
    pose: {
      root: { x: 102, y: 54, scale: 1.06, rotateZ: 72 },
      shoulder: joint(4, 0, -4),
      elbow: joint(26, 0, 0),
      wrist: joint(-18, 0, 0),
      grip: 24,
      book: { x: -184, y: -244, rotateZ: -24, scale: 0.62, visible: 0, attached: false },
    },
  },
];

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
const easeInOut = (amount: number) => 0.5 - Math.cos(Math.PI * amount) / 2;

const mixJoint = (from: JointTransform, to: JointTransform, amount: number): JointTransform => ({
  rotateX: mix(from.rotateX, to.rotateX, amount),
  rotateY: mix(from.rotateY, to.rotateY, amount),
  rotateZ: mix(from.rotateZ, to.rotateZ, amount),
});

export function cloneKeyframes(keyframes: AnimationKeyframe[]): AnimationKeyframe[] {
  return structuredClone(keyframes);
}

export function sampleArmAnimation(keyframes: AnimationKeyframe[], frame: number): ArmRigPose {
  const ordered = [...keyframes].sort((a, b) => a.frame - b.frame);
  const first = ordered[0];
  const last = ordered[ordered.length - 1];

  if (!first || !last) {
    return cloneKeyframes(DEFAULT_ARM_KEYFRAMES)[0].pose;
  }

  if (frame <= first.frame) return structuredClone(first.pose);
  if (frame >= last.frame) return structuredClone(last.pose);

  const nextIndex = ordered.findIndex((keyframe) => keyframe.frame >= frame);
  const from = ordered[nextIndex - 1];
  const to = ordered[nextIndex];
  const rawAmount = (frame - from.frame) / Math.max(1, to.frame - from.frame);
  const amount = to.interpolation === "easeInOut" ? easeInOut(rawAmount) : rawAmount;

  return {
    root: {
      x: mix(from.pose.root.x, to.pose.root.x, amount),
      y: mix(from.pose.root.y, to.pose.root.y, amount),
      scale: mix(from.pose.root.scale, to.pose.root.scale, amount),
      rotateZ: mix(from.pose.root.rotateZ, to.pose.root.rotateZ, amount),
    },
    shoulder: mixJoint(from.pose.shoulder, to.pose.shoulder, amount),
    elbow: mixJoint(from.pose.elbow, to.pose.elbow, amount),
    wrist: mixJoint(from.pose.wrist, to.pose.wrist, amount),
    grip: mix(from.pose.grip, to.pose.grip, amount),
    book: {
      x: mix(from.pose.book.x, to.pose.book.x, amount),
      y: mix(from.pose.book.y, to.pose.book.y, amount),
      rotateZ: mix(from.pose.book.rotateZ, to.pose.book.rotateZ, amount),
      scale: mix(from.pose.book.scale, to.pose.book.scale, amount),
      visible: mix(from.pose.book.visible, to.pose.book.visible, amount),
      attached: amount < 1 ? from.pose.book.attached : to.pose.book.attached,
    },
  };
}
