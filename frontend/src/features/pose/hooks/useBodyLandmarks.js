import { useCallback, useEffect, useRef, useState } from 'react'
import { CONSECUTIVE_ERROR_LIMIT, MAX_DETECTIONS_PER_SECOND, READOUT_INTERVAL_MS } from '../config/landmarkConfig'
import { extractKeyLandmarks, getPrimaryPose } from '../lib/landmarks'
import { recordPoseLifecycle } from '../lib/poseLifecycle'
import { clearCanvas, drawOverlay } from '../lib/overlayCanvas'

const INITIAL_VIEW = { phase: 'waiting', personDetected: false, keyLandmarks: null, fps: 0, error: null }

/*
 * Runs MediaPipe detectForVideo() on each new frame of the camera's video element.
 * - Runs only while the camera is active and a Pose Landmarker is loaded. Stops when either changes.
 * - Each frame is processed once. Repeated frames are skipped, and the rate is capped.
 * - Results are kept in a ref and sent to subscribers on every frame, without re-rendering React.
 *   The React readout updates about four times a second.
 * - Repeated errors stop detection (see CONSECUTIVE_ERROR_LIMIT) rather than failing on every frame.
 * Returns the readout view, plus subscribe() and getLatest() for code that needs the coordinates.
 */
export function useBodyLandmarks({ videoRef, canvasRef, isActive, landmarker, enabled = true }) {
  const [state, setState] = useState(INITIAL_VIEW)
  const latestRef = useRef(null)
  const listenersRef = useRef(new Set())

  const subscribe = useCallback((listener) => {
    listenersRef.current.add(listener)
    return () => {
      listenersRef.current.delete(listener)
    }
  }, [])

  const getLatest = useCallback(() => latestRef.current, [])

  useEffect(() => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!enabled || !isActive || !landmarker || !video) return undefined

    let stopped = false
    let frameHandle = null
    let callbackHandle = null
    let lastMediaTime = -1
    let lastTimestamp = 0
    let consecutiveErrors = 0
    let framesInWindow = 0
    let windowStart = performance.now()
    let lastReadout = 0
    let lastFrameTime = 0
    const supportsVideoCallback = typeof video.requestVideoFrameCallback === 'function'

    const stopWithError = (error) => {
      stopped = true
      clearCanvas(canvas)
      latestRef.current = null
      recordPoseLifecycle('detection-error', { message: error?.message })
      setState({ phase: 'error', personDetected: false, keyLandmarks: null, fps: 0, error })
    }

    const processFrame = () => {
      if (stopped || video.readyState < 2 || video.videoWidth === 0) return
      if (video.currentTime === lastMediaTime) return // this frame has already been processed
      lastMediaTime = video.currentTime

      // detectForVideo needs strictly increasing timestamps in milliseconds.
      let timestamp = performance.now()
      if (timestamp <= lastTimestamp) timestamp = lastTimestamp + 1
      lastTimestamp = timestamp

      let result
      try {
        result = landmarker.detectForVideo(video, timestamp)
        consecutiveErrors = 0
      } catch (error) {
        consecutiveErrors += 1
        if (consecutiveErrors >= CONSECUTIVE_ERROR_LIMIT) stopWithError(error)
        return
      }

      const pose = getPrimaryPose(result)
      const keyLandmarks = pose ? extractKeyLandmarks(pose) : null
      const latest = {
        timestamp,
        personDetected: pose !== null,
        landmarks: pose,
        worldLandmarks: result.worldLandmarks?.[0] ?? null,
        keyLandmarks,
        frameWidth: video.videoWidth,
        frameHeight: video.videoHeight,
      }
      latestRef.current = latest
      listenersRef.current.forEach((listener) => listener(latest))
      drawOverlay(canvas, pose, video)

      framesInWindow += 1
      const now = performance.now()
      let fps = null
      if (now - windowStart >= 1000) {
        fps = Math.round((framesInWindow * 1000) / (now - windowStart))
        framesInWindow = 0
        windowStart = now
      }
      if (fps !== null || now - lastReadout >= READOUT_INTERVAL_MS) {
        lastReadout = now
        setState((previous) => ({
          phase: pose ? 'tracking' : 'no-person',
          personDetected: pose !== null,
          keyLandmarks,
          fps: fps ?? previous.fps,
          error: null,
        }))
      }
    }

    const onVideoFrame = () => {
      processFrame()
      if (!stopped) callbackHandle = video.requestVideoFrameCallback(onVideoFrame)
    }

    const onAnimationFrame = (now) => {
      if (stopped) return
      if (now - lastFrameTime >= 1000 / MAX_DETECTIONS_PER_SECOND) {
        lastFrameTime = now
        processFrame()
      }
      frameHandle = requestAnimationFrame(onAnimationFrame)
    }

    recordPoseLifecycle('detection-started')
    if (supportsVideoCallback) {
      callbackHandle = video.requestVideoFrameCallback(onVideoFrame)
    } else {
      frameHandle = requestAnimationFrame(onAnimationFrame)
    }

    return () => {
      stopped = true
      if (frameHandle !== null) cancelAnimationFrame(frameHandle)
      if (callbackHandle !== null) video.cancelVideoFrameCallback(callbackHandle)
      clearCanvas(canvas)
      latestRef.current = null
      recordPoseLifecycle('detection-stopped')
      // A restart must not show the phase from the previous run until a new frame has been processed.
      setState(INITIAL_VIEW)
    }
  }, [enabled, isActive, landmarker, videoRef, canvasRef])

  // The readout reflects why detection is not running, even if the last run left a different phase.
  let view = state
  if (!isActive) view = { ...state, phase: 'camera-off' }
  else if (!enabled) view = { ...state, phase: 'paused' }
  else if (!landmarker) view = { ...state, phase: 'model-off' }

  return { view, subscribe, getLatest }
}
