// 1 column on mobile, 2 on tablet, 12 on desktop. Children set their own
// spans, for example "lg:col-span-8", so future dashboard cards can be placed freely.
export default function ContentGrid({ children, className = '' }) {
  return (
    <div className={`grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-12 ${className}`}>
      {children}
    </div>
  )
}
