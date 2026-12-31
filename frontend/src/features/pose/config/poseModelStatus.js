// Status presentation for the pose model panel. Tones use the shared Badge tones.
export const POSE_MODEL_STATUS = {
  idle: {
    label: 'Model not loaded',
    tone: 'neutral',
    description: 'The model downloads only when you press Load pose model, so the page stays light until then.',
  },
  loading: {
    label: 'Loading pose model',
    tone: 'amber',
    pulse: true,
    description: 'Downloading the model and runtime. This can take a few seconds on the first load.',
  },
  ready: {
    label: 'Pose model ready',
    tone: 'success',
    description: 'The model is initialised. Body detection is not running yet.',
  },
  error: {
    label: 'Pose model unavailable',
    tone: 'danger',
    description: 'The model could not be started. Check the reason below, then try again.',
  },
}

export const DELEGATE_LABEL = {
  GPU: 'Running on the GPU',
  CPU: 'Running on the CPU (fallback)',
}
