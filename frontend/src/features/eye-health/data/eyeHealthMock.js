/*
 * MOCK DATA for eye health UI testing only. No camera or eye detection is used.
 * Shapes are kept simple so a future backend response can replace them without
 * changing the components.
 */

export const MOCK_EYE_HEALTH = {
  meta: { source: 'mock' },
  strainIndex: 24,
  blinkRatePerMinute: 14,
  twentyTwentyTwenty: { completed: 9, target: 12 },
  glare: { score: 2, maxScore: 10 },
  contrast: { percent: 68 },
}
