// Status presentation for the body landmark readout. Tones use the shared Badge tones.
export const LANDMARK_STATUS = {
  paused: {
    label: 'Detection paused',
    tone: 'neutral',
    description: 'Live analysis is off while simulated data is selected. Choose Live camera to analyse posture again.',
  },
  'camera-off': {
    label: 'Camera is off',
    tone: 'neutral',
    description: 'Start the camera to begin body landmark detection.',
  },
  'model-off': {
    label: 'Pose model not loaded',
    tone: 'neutral',
    description: 'Load the pose model to start detecting body landmarks.',
  },
  waiting: {
    label: 'Waiting for video frames',
    tone: 'amber',
    pulse: true,
    description: 'The camera is starting. Detection begins once frames arrive.',
  },
  'no-person': {
    label: 'No person detected',
    tone: 'amber',
    description: 'Move into the camera frame. Landmarks appear when a person is visible.',
  },
  tracking: {
    label: 'Person detected',
    tone: 'success',
    pulse: true,
    description: 'Body landmarks are tracked from live frames. No posture is assessed yet.',
  },
  error: {
    label: 'Detection stopped',
    tone: 'danger',
    description: 'Landmark detection failed repeatedly on this device. Stop and start the camera to try again.',
  },
}
