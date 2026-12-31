# MediaPipe Pose Landmarker model

- File: `models/pose_landmarker_lite.task` (5,777,746 bytes)
- SHA-256: `59929e1d1ee95287735ddd833b19cf4ac46d29bc7afddbbf6753c459690d574a`
- Model: MediaPipe Pose Landmarker, lite variant (official model name).
- Source used: the identical file was taken from the npm packages `@yosefsabag/mediapipe-pose@0.6.0`
  and `pose-landmarker-react-native`, which both ship it under MIT. Both copies have the same hash.
- Verify before production: compare the SHA-256 with the file published by Google for MediaPipe
  (https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker).
- Licence of the model: Apache-2.0, as published by Google for the MediaPipe models.

The WASM runtime is not stored in this repository. `scripts/copy-mediapipe-wasm.mjs` copies it from the
pinned `@mediapipe/tasks-vision@1.5.0` package into `public/mediapipe/wasm/` before `dev` and `build`.
