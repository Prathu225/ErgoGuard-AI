// Body landmark configuration. Landmark indices follow the MediaPipe Pose topology (33 landmarks).
// Coordinates from the detector are normalised to the video frame: x and y run from 0 to 1.

export const LANDMARK = {
  NOSE: 0,
  LEFT_EAR: 7,
  RIGHT_EAR: 8,
  LEFT_SHOULDER: 11,
  RIGHT_SHOULDER: 12,
  LEFT_HIP: 23,
  RIGHT_HIP: 24,
}

// The landmarks shown in the readout and drawn larger on the overlay.
export const KEY_LANDMARKS = [
  { key: 'nose', label: 'Nose', index: LANDMARK.NOSE },
  { key: 'leftEar', label: 'Left ear', index: LANDMARK.LEFT_EAR },
  { key: 'rightEar', label: 'Right ear', index: LANDMARK.RIGHT_EAR },
  { key: 'leftShoulder', label: 'Left shoulder', index: LANDMARK.LEFT_SHOULDER },
  { key: 'rightShoulder', label: 'Right shoulder', index: LANDMARK.RIGHT_SHOULDER },
  { key: 'leftHip', label: 'Left hip', index: LANDMARK.LEFT_HIP },
  { key: 'rightHip', label: 'Right hip', index: LANDMARK.RIGHT_HIP },
]

// Skeleton connections. Same pairs as PoseLandmarker.POSE_CONNECTIONS in @mediapipe/tasks-vision 1.5.0;
// a test in this project's verification checks that they still match the installed library.
export const POSE_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8], [9, 10], [11, 12],
  [11, 13], [13, 15], [15, 17], [15, 19], [15, 21], [17, 19], [12, 14], [14, 16], [16, 18], [16, 20],
  [16, 22], [18, 20], [11, 23], [12, 24], [23, 24], [23, 25], [24, 26], [25, 27], [26, 28], [27, 29],
  [28, 30], [29, 31], [30, 32], [27, 31], [28, 32],
]

// A landmark counts as visible when the detector is at least this confident it is in the frame.
export const MIN_VISIBILITY = 0.5

// Upper limit on how often a frame is processed when the browser cannot report new video frames.
export const MAX_DETECTIONS_PER_SECOND = 30

// Stop detection after this many failures in a row, rather than failing on every frame.
export const CONSECUTIVE_ERROR_LIMIT = 5

// How often the React readout is refreshed. Frames are processed faster than this, without re-rendering.
export const READOUT_INTERVAL_MS = 250

// Overlay colours. Hex values, because they are drawn on a canvas.
export const OVERLAY_COLORS = {
  connection: 'rgba(255, 255, 255, 0.85)',
  joint: '#ffffff',
  keyJoint: '#770737',
}
