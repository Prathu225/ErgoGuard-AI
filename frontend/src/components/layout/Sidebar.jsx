import SidebarNavItem from './SidebarNavItem'
import { NAV_ITEMS } from '../../config/navigation'

// On desktop the sidebar is always visible. On smaller screens it is a drawer
// that stays hidden (and out of the tab order) until opened.
export default function Sidebar({ isOpen, isDesktop, onNavigate }) {
  const hiddenDrawer = !isDesktop && !isOpen

  return (
    <aside
      id="sidebar"
      inert={hiddenDrawer}
      className={`fixed bottom-0 left-0 top-[var(--height-topbar)] z-40 flex w-sidebar flex-col overflow-y-auto border-r border-line bg-surface transition-transform duration-200 ease-out motion-reduce:transition-none lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <nav aria-label="Primary" className="flex flex-col gap-1 p-4">
        {NAV_ITEMS.map((item) => (
          <SidebarNavItem key={item.path} {...item} onNavigate={onNavigate} />
        ))}
      </nav>
    </aside>
  )
}
