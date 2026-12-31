import { useCallback, useEffect, useRef, useState } from 'react'
import { createPoseLandmarker } from '../lib/poseLandmarkerLoader'
import { POSE_MODEL_ERROR, PoseModelError } from '../lib/poseModelError'
import { recordPoseLifecycle } from '../lib/poseLifecycle'

/*
 * Owns one Pose Landmarker and its lifecycle, separately from the camera.
 * - load() is idempotent: it does nothing when a model is ready or already loading.
 * - release() and unmounting close the model and cancel a load still in progress.
 * Detection itself is not run here. getLandmarker() is for the detection tasks that come later.
 */
export function usePoseLandmarker() {
  const [state, setState] = useState({ status: 'idle', delegate: null, error: null, landmarker: null })
  const landmarkerRef = useRef(null)
  const loadControllerRef = useRef(null)
  const mountedRef = useRef(false)

  const closeLandmarker = useCallback(() => {
    const landmarker = landmarkerRef.current
    landmarkerRef.current = null
    if (!landmarker) return
    landmarker.close()
    recordPoseLifecycle('closed')
  }, [])

  const release = useCallback(() => {
    loadControllerRef.current?.abort()
    loadControllerRef.current = null
    closeLandmarker()
    setState({ status: 'idle', delegate: null, error: null, landmarker: null })
  }, [closeLandmarker])

  const load = useCallback(async () => {
    if (landmarkerRef.current || loadControllerRef.current) return

    const controller = new AbortController()
    loadControllerRef.current = controller
    setState({ status: 'loading', delegate: null, error: null, landmarker: null })

    try {
      const { landmarker, delegate } = await createPoseLandmarker({ signal: controller.signal })

      // The component left, or release() ran, while the model was loading. Close it right away.
      if (controller.signal.aborted || !mountedRef.current) {
        landmarker.close()
        recordPoseLifecycle('closed')
        return
      }

      landmarkerRef.current = landmarker
      recordPoseLifecycle('created', { delegate })
      setState({ status: 'ready', delegate, error: null, landmarker })
    } catch (error) {
      if (controller.signal.aborted || error.name === 'AbortError') return
      const modelError = error instanceof PoseModelError ? error : new PoseModelError(POSE_MODEL_ERROR.INIT, error)
      setState({ status: 'error', delegate: null, error: modelError, landmarker: null })
    } finally {
      if (loadControllerRef.current === controller) loadControllerRef.current = null
    }
  }, [])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      loadControllerRef.current?.abort()
      loadControllerRef.current = null
      closeLandmarker()
    }
  }, [closeLandmarker])

  const getLandmarker = useCallback(() => landmarkerRef.current, [])

  return {
    status: state.status,
    delegate: state.delegate,
    error: state.error,
    landmarker: state.landmarker,
    load,
    release,
    getLandmarker,
  }
}
