// Base surface for dashboard panels: token border, radius, and card shadow.
export default function Card({ as: Tag = 'section', className = '', children, ...props }) {
  return (
    <Tag
      className={`rounded-card border border-line bg-surface p-5 shadow-card sm:p-6 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
