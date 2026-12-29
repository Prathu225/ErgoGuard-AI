import { NavLink } from 'react-router'

export default function SidebarNavItem({ label, path, icon: Icon, onNavigate }) {
  return (
    <NavLink
      to={path}
      onClick={onNavigate}
      className={({ isActive }) =>
        `flex h-11 items-center gap-3 rounded-control px-3 text-ui font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
          isActive ? 'bg-brand text-white' : 'text-body hover:bg-chip hover:text-ink'
        }`
      }
    >
      <Icon className="size-5 shrink-0" />
      <span className="truncate">{label}</span>
    </NavLink>
  )
}
