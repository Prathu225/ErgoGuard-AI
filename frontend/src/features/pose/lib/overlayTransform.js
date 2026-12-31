// The camera preview uses object-fit: cover. The video is scaled to fill the frame and cropped at the
// edges, so normalised landmark positions must be mapped through the same scale and offset.
// The canvas itself is drawn un-mirrored; the CSS mirror applied to the overlay matches the video.

export function computeCoverTransform({ videoWidth, videoHeight, width, height }) {
  const scale = Math.max(width / videoWidth, height / videoHeight)
  return {
    scale,
    offsetX: (width - videoWidth * scale) / 2,
    offsetY: (height - videoHeight * scale) / 2,
    videoWidth,
    videoHeight,
  }
}

export function toCanvasPoint(transform, landmark) {
  return {
    x: landmark.x * transform.videoWidth * transform.scale + transform.offsetX,
    y: landmark.y * transform.videoHeight * transform.scale + transform.offsetY,
  }
}
