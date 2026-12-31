import { useCallback, useEffect, useRef, useState } from 'react'
import { getCameraErrorState, getUnavailableState, isCameraSupported } from '../lib/cameraErrors'

const VIDEO_CONSTRAINTS = {
  width: { ideal: 640 },
  height: { ideal: 480 },
  facingMode: 'user',
}

/*
 * Owns the webcam stream for one component instance.
 * - start() opens the camera. Repeated calls while a stream exists or is starting are ignored.
 * - stop() and unmounting stop every track, and cancel a request that is still pending.
 * The browser grants or denies access; this hook never reads or stores frames.
 */
export function useCamera() {
  const [state, setState] = useState({ status: 'idle', detail: null })
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const pendingRef = useRef(null) // id of the in-flight request, or null
  const requestCounterRef = useRef(0)
  const mountedRef = useRef(false)

  const stopStream = useCallback(() => {
    const stream = streamRef.current
    streamRef.current = null
    if (!stream) return
    stream.getTracks().forEach((track) => {
      track.onended = null
      track.stop()
    })
  }, [])

  const start = useCallback(async () => {
    // Ignore duplicate requests: a stream already exists, or a request is in flight.
    if (streamRef.current || pendingRef.current !== null) return

    const unavailable = getUnavailableState()
    if (unavailable) {
      setState(unavailable)
      return
    }

    const requestId = ++requestCounterRef.current
    pendingRef.current = requestId
    setState({ status: 'starting', detail: null })

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: VIDEO_CONSTRAINTS, audio: false })

      // The request was cancelled (stop, unmount, or a newer request). Release the camera immediately.
      if (!mountedRef.current || requestId !== requestCounterRef.current) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }

      streamRef.current = stream
      stream.getTracks().forEach((track) => {
        // If the camera is unplugged or access is revoked, the track ends on its own.
        track.onended = () => {
          if (streamRef.current !== stream) return
          stopStream()
          setState({ status: 'unavailable', detail: 'The camera was disconnected or access was revoked.' })
        }
      })
      setState({ status: 'active', detail: null })
    } catch (error) {
      if (!mountedRef.current || requestId !== requestCounterRef.current) return
      setState(getCameraErrorState(error))
    } finally {
      if (pendingRef.current === requestId) pendingRef.current = null
    }
  }, [stopStream])

  const stop = useCallback(() => {
    requestCounterRef.current += 1 // cancels any request still waiting for permission
    pendingRef.current = null
    stopStream()
    setState({ status: 'idle', detail: null })
  }, [stopStream])

  // Track mount state and release the camera when the component unmounts.
  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      requestCounterRef.current += 1
      pendingRef.current = null
      stopStream()
    }
  }, [stopStream])

  // Attach the stream to the <video> element while the camera is active.
  useEffect(() => {
    const video = videoRef.current
    if (state.status !== 'active' || !video || !streamRef.current) return undefined

    video.srcObject = streamRef.current
    const playing = video.play()
    if (playing && typeof playing.catch === 'function') playing.catch(() => {})

    return () => {
      video.srcObject = null
    }
  }, [state.status])

  return {
    status: state.status,
    detail: state.detail,
    videoRef,
    start,
    stop,
    isSupported: isCameraSupported(),
  }
}
