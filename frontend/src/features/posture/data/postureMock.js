/*
 * MOCK DATA for posture UI testing only. Nothing here is measured from a camera,
 * and no AI posture detection exists yet. Shapes are kept simple so a future
 * backend response can replace them without changing the components.
 */

export const POSTURE_MOCK_META = { source: 'mock' }

export const POSTURE_TARGETS = {
  alignmentMinPercent: 80,
  forwardLeanMaxDegrees: 10,
}

export const MOCK_POSTURE_SNAPSHOTS = {
  good: {
    meta: POSTURE_MOCK_META,
    alignmentScore: 92,
    forwardLeanDegrees: 4,
    minutesInState: 18,
    checks: [
      { id: 'spine', label: 'Spine', onTarget: true, detail: 'Aligned with the backrest' },
      { id: 'head', label: 'Head position', onTarget: true, detail: 'Centered over shoulders' },
      { id: 'shoulders', label: 'Shoulders', onTarget: true, detail: 'Level and relaxed' },
    ],
  },
  bad: {
    meta: POSTURE_MOCK_META,
    alignmentScore: 46,
    forwardLeanDegrees: 24,
    minutesInState: 6,
    checks: [
      { id: 'spine', label: 'Spine', onTarget: false, detail: 'Slouched away from the backrest' },
      { id: 'head', label: 'Head position', onTarget: false, detail: 'Pushed forward of shoulders' },
      { id: 'shoulders', label: 'Shoulders', onTarget: false, detail: 'Raised toward the ears' },
    ],
  },
}
