export const MOTION = {
  filter: {
    delayMs: 550,        
    staggerStepMs: 110,  
    staggerMaxItems: 10,
  },
  collapse: {
    durationMs: 560,
    openDelayFrames: 2,
  },
  carousel: {
    scrollDurationMs: 900,
    stepRatio: 0.8,
    minStepPx: 240,
    maxFadeRatio: 0.65,
    minFadeSpanPx: 180,
    minSideOpacity: 0.32,
    maxSideOpacity: 0.72,
    minSideScale: 0.94,
    maxSideScale: 0.985,
  },
};

export function getStaggerDelayMs(
  index,
  stepMs = MOTION.filter.staggerStepMs,
  maxItems = MOTION.filter.staggerMaxItems
) {
  return Math.min(index, maxItems) * stepMs;
}