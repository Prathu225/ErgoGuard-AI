// Browser support checks and mapping of getUserMedia errors to camera statuses.

export function isCameraSupported() {
  return typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia)
}

export function isSecureOrigin() {
  return typeof window !== 'undefined' && window.isSecureContext === true
}

// Returns the status and a plain-language detail for a failed or unsupported camera request.
export function getUnavailableState() {
  if (!isCameraSupported()) {
    return { status: 'unavailable', detail: 'This browser does not support camera access.' }
  }
  if (!isSecureOrigin()) {
    return { status: 'unavailable', detail: 'Camera access needs a secure connection (https or localhost).' }
  }
  return null
}

export function getCameraErrorState(error) {
  switch (error?.name) {
    case 'NotAllowedError':
    case 'PermissionDeniedError':
    case 'SecurityError':
      return { status: 'denied', detail: null }
    case 'NotFoundError':
    case 'DevicesNotFoundError':
      return { status: 'unavailable', detail: 'No camera was found on this device.' }
    case 'NotReadableError':
    case 'TrackStartError':
      return { status: 'unavailable', detail: 'The camera is in use by another app or could not start.' }
    case 'OverconstrainedError':
    case 'ConstraintNotSatisfiedError':
      return { status: 'unavailable', detail: 'This camera does not support the requested settings.' }
    default:
      return { status: 'unavailable', detail: 'An unexpected camera error occurred. Try again.' }
  }
}
