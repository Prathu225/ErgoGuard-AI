import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import Sidebar from '../components/layout/Sidebar'
import TopBar from '../components/layout/TopBar'
import { useMonitoring } from '../features/monitoring/useMonitoring'
import { getPageTitle } from '../config/navigation'
import { useMediaQuery } from '../hooks/useMediaQuery'

// Shell for every page: top bar, sidebar, and the routed content.
export default function AppLayout() {
  const { pathname } = useLocation()
  const { status: monitoringStatus } = useMonitoring()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const [menuOpen, setMenuOpen] = useState(false)

  const drawerOpen = !isDesktop && menuOpen

  // Escape closes the drawer and the page does not scroll behind it.
  useEffect(() => {
    if (!drawerOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [drawerOpen])

  return (
    <div className="min-h-svh bg-canvas">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-surface focus:px-3 focus:py-2 focus:text-ui focus:font-semibold focus:text-ink focus:shadow-card"
      >
        Skip to content
      </a>

      <TopBar
        title={getPageTitle(pathname)}
        monitoringStatus={monitoringStatus}
        menuOpen={drawerOpen}
        onMenuToggle={() => setMenuOpen((open) => !open)}
      />

      <Sidebar
        isOpen={menuOpen}
        isDesktop={isDesktop}
        onNavigate={() => setMenuOpen(false)}
      />

      {drawerOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-x-0 bottom-0 top-[var(--height-topbar)] z-30 cursor-default bg-ink/40"
        />
      )}

      <main id="main-content" tabIndex={-1} className="min-h-svh pt-topbar outline-none lg:pl-sidebar">
        <Outlet />
      </main>
    </div>
  )
}
