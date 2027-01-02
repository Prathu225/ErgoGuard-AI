// Status presentation for the camera preview. Tones use the shared Badge tones.
export const CAMERA_STATUS = {
  idle: {
    label: 'Camera not started',
    tone: 'neutral',
    description: 'Start the camera to preview your webcam. Video is not recorded.',
  },
  starting: {
    label: 'Requesting camera access',
    tone: 'amber',
    description: 'Allow camera access in the browser prompt to continue.',
  },
  active: {
    label: 'Camera active',
    tone: 'success',
    pulse: true,
    description: 'Live preview is on. Stop the camera when you have finished.',
  },
  denied: {
    label: 'Camera permission denied',
    tone: 'danger',
    description:
      'Camera access is blocked for this site. Allow the camera in your browser’s site settings, then press Start camera again.',
  },
  unavailable: {
    label: 'Camera unavailable',
    tone: 'amber',
    description: 'The camera could not be used. Check the details below, then try again.',
  },
}

export const CAMERA_PRIVACY_NOTE =
  'Video stays in this browser tab and is not recorded or uploaded by ErgoGuard. Body landmarks are analysed in this browser only.'
