// Constrains page content to the design's max width and applies responsive padding.
export default function PageContainer({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-content px-4 py-6 sm:px-6 lg:px-8 lg:py-8 ${className}`}>
      {children}
    </div>
  )
}
