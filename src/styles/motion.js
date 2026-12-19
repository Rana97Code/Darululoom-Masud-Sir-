export const MOTION = {
  filter: {
    delayMs: 90,
    staggerStepMs: 38,
    staggerMaxItems: 8,
  },
  collapse: {
    durationMs: 380,
    openDelayFrames: 1,
  },
  carousel: {
    scrollDurationMs: 750,
    stepRatio: 0.8,
    minStepPx: 240,
    maxFadeRatio: 0.65,
    minFadeSpanPx: 180,
    minSideOpacity: 0.36,
    maxSideOpacity: 0.76,
    minSideScale: 0.955,
    maxSideScale: 0.988,
  },
};

export function getStaggerDelayMs(
  index,
  stepMs = MOTION.filter.staggerStepMs,
  maxItems = MOTION.filter.staggerMaxItems
) {
  return Math.min(index, maxItems) * stepMs;
}