// Thresholds for the rule-based posture classifier. Every limit used by the classifier lives here.
//
// Angles are in degrees, measured in the image plane from normalised landmarks converted to pixels.
// "good" is the limit a reading must stay within for GOOD. "bad" is the limit that triggers BAD.
// A reading between the two is HOLD: it neither confirms GOOD nor BAD, and the current state stays.
//
// These are starting values for 2D camera analysis, not clinical limits. Tune them with real recordings.
export const POSTURE_THRESHOLDS = {
  shoulderTiltDegrees: { good: 5, bad: 10 },
  headOffsetRatio: { good: 0.2, bad: 0.35 }, // horizontal offset of the nose, as a share of shoulder width
  spineLeanDegrees: { good: 8, bad: 15 }, // only measured when both hips are visible

  // Shoulder width as a share of frame width. Below this the person is too far away to measure reliably.
  minShoulderWidthRatio: 0.08,

  // Landmarks that must be visible before any posture decision is made.
  requiredLandmarks: ['nose', 'leftShoulder', 'rightShoulder'],

  // Consecutive frames needed before the state changes. Prevents flicker from frame-to-frame noise.
  confirmFrames: 5,
  unknownConfirmFrames: 8,
}
