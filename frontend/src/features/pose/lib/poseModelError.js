// Error type for pose model loading. The code tells the UI which step failed.
export const POSE_MODEL_ERROR = {
  RUNTIME: 'runtime', // the MediaPipe JavaScript or WASM runtime could not be loaded
  MODEL: 'model', // the .task model file could not be downloaded
  INIT: 'init', // the model downloaded but could not be initialised on any delegate
  UNSUPPORTED: 'unsupported', // no WebGL 2 and no WebAssembly support
}

export const POSE_MODEL_ERROR_MESSAGE = {
  [POSE_MODEL_ERROR.RUNTIME]: 'The MediaPipe runtime could not be loaded. Check your connection and try again.',
  [POSE_MODEL_ERROR.MODEL]: 'The pose model file could not be downloaded. Check your connection and try again.',
  [POSE_MODEL_ERROR.INIT]: 'The pose model could not be started on this device. The runtime or model file may be incompatible or damaged.',
  [POSE_MODEL_ERROR.UNSUPPORTED]: 'This browser cannot run the pose model. Try a current version of Chrome, Edge, or Safari.',
}

export class PoseModelError extends Error {
  constructor(code, cause) {
    super(POSE_MODEL_ERROR_MESSAGE[code])
    this.name = 'PoseModelError'
    this.code = code
    this.cause = cause
  }
}
