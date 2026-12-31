import { POSE_MODEL_CONFIG } from '../config/poseModelConfig'
import { POSE_MODEL_ERROR, PoseModelError } from './poseModelError'

// Creates a Pose Landmarker. Steps run in order, and each step reports its own failure:
//   1. load the MediaPipe JavaScript module (imported lazily, so it is not in the main bundle)
//   2. download the .task model file
//   3. load the WASM runtime
//   4. create the landmarker, trying the GPU delegate first and then the CPU
// Nothing here touches the camera.

function hasWebAssembly() {
  return typeof WebAssembly === 'object' && typeof WebAssembly.instantiate === 'function'
}

function hasWebGL2() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2'))
  } catch {
    return false
  }
}

async function loadTasksModule() {
  try {
    return await import('@mediapipe/tasks-vision')
  } catch (error) {
    throw new PoseModelError(POSE_MODEL_ERROR.RUNTIME, error)
  }
}

async function downloadModel(signal) {
  let response
  try {
    response = await fetch(POSE_MODEL_CONFIG.modelPath, { signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new PoseModelError(POSE_MODEL_ERROR.MODEL, error)
  }
  if (!response.ok) {
    throw new PoseModelError(POSE_MODEL_ERROR.MODEL, new Error(`HTTP ${response.status}`))
  }
  return new Uint8Array(await response.arrayBuffer())
}

export async function createPoseLandmarker({ signal } = {}) {
  if (!hasWebAssembly()) throw new PoseModelError(POSE_MODEL_ERROR.UNSUPPORTED)

  const { FilesetResolver, PoseLandmarker } = await loadTasksModule()
  const modelBuffer = await downloadModel(signal)

  let vision
  try {
    vision = await FilesetResolver.forVisionTasks(POSE_MODEL_CONFIG.wasmBasePath)
  } catch (error) {
    throw new PoseModelError(POSE_MODEL_ERROR.RUNTIME, error)
  }

  let lastError = null
  for (const delegate of POSE_MODEL_CONFIG.delegates) {
    if (delegate === 'GPU' && !hasWebGL2()) continue
    try {
      const landmarker = await PoseLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetBuffer: modelBuffer, delegate },
        runningMode: POSE_MODEL_CONFIG.runningMode,
        numPoses: POSE_MODEL_CONFIG.numPoses,
      })
      return { landmarker, delegate }
    } catch (error) {
      lastError = error
    }
  }

  if (!lastError && !hasWebGL2()) {
    // Only the CPU path was possible and it was skipped, so this browser cannot run the model.
    throw new PoseModelError(POSE_MODEL_ERROR.UNSUPPORTED)
  }
  throw new PoseModelError(POSE_MODEL_ERROR.INIT, lastError)
}
