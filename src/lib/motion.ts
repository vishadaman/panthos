export const easeOut = [0.16, 1, 0.3, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const blurReveal = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
};

export const defaultTransition = {
  duration: 0.65,
  ease: easeOut,
};

/** Map scroll progress 0–1 to active step index */
export function progressToStep(
  progress: number,
  stepCount: number
): number {
  const clamped = Math.max(0, Math.min(1, progress));
  return Math.min(stepCount - 1, Math.floor(clamped * stepCount));
}
