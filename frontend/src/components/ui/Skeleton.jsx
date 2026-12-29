// Loading placeholder block. Respects reduced-motion preferences.
export default function Skeleton({ className = '' }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-control bg-chip motion-reduce:animate-none ${className}`} />
}
