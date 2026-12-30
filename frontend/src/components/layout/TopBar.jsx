import BrandMark from './BrandMark'
import MonitoringStatusIndicator from './MonitoringStatusIndicator'
import UserProfile from './UserProfile'
import { APP_NAME } from '../../config/app'
import { CloseIcon, MenuIcon } from '../icons/Icons'

export default function TopBar({ title, monitoringStatus, menuOpen, onMenuToggle }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-topbar items-center border-b border-line bg-surface">
      {/* Brand column. On desktop it lines up with the sidebar width. */}
      <div className="flex h-full items-center gap-2 px-3 sm:gap-3 sm:px-4 lg:w-sidebar lg:border-r lg:border-line lg:px-5">
        <button
          type="button"
          onClick={onMenuToggle}
          aria-controls="sidebar"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          className="-ml-2 grid size-11 place-items-center rounded-control text-body hover:bg-chip hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:hidden"
        >
          {menuOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
        <BrandMark />
        <span className="hidden font-heading text-subheading font-bold text-ink sm:inline">
          {APP_NAME}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-between gap-2 px-3 sm:gap-4 sm:px-4 lg:px-8">
        <h1 className="min-w-0 font-heading text-heading font-bold text-ink max-sm:line-clamp-2 max-sm:leading-snug sm:truncate sm:text-title">{title}</h1>
        <div className="flex shrink-0 items-center gap-2 sm:gap-5">
          <MonitoringStatusIndicator status={monitoringStatus} />
          <span className="hidden h-8 w-px bg-line md:block" aria-hidden="true" />
          <UserProfile />
        </div>
      </div>
    </header>
  )
}
