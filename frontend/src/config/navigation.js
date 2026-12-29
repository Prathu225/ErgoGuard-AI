import { DashboardIcon, EyeIcon, PostureIcon, SettingsIcon } from '../components/icons/Icons'

export const NAV_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', title: 'Dashboard', icon: DashboardIcon },
  { label: 'Posture Monitor', path: '/posture-monitor', title: 'Posture Monitor', icon: PostureIcon },
  { label: 'Eye Health', path: '/eye-health', title: 'Eye Health', icon: EyeIcon },
  { label: 'Settings', path: '/settings', title: 'Settings', icon: SettingsIcon },
]

export function getPageTitle(pathname) {
  const match = NAV_ITEMS.find((item) => pathname.startsWith(item.path))
  return match ? match.title : 'Page not found'
}
