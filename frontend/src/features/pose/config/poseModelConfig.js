// Configuration for the MediaPipe Pose Landmarker. Both paths are served from /public.
export const POSE_MODEL_CONFIG = {
  wasmBasePath: '/mediapipe/wasm',
  modelPath: '/mediapipe/models/pose_landmarker_lite.task',
  // Try the GPU first, then fall back to the CPU if the GPU cannot be used on this device.
  delegates: ['GPU', 'CPU'],
  runningMode: 'VIDEO', // frames are processed in sequence from a live video element
  numPoses: 1,
}
