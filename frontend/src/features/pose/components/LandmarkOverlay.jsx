// Canvas drawn over the live preview. Mirrored with the same CSS as the video so the two line up.
export default function LandmarkOverlay({ canvasRef }) {
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100"
    />
  )
}
