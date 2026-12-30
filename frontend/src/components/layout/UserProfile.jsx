import { CURRENT_USER } from '../../config/app'
import { getInitials } from '../../lib/initials'
import { useProfile } from '../../features/settings/hooks/useProfile'

// Name and initials come from the saved profile settings. The plan comes from the account config.
export default function UserProfile() {
  const { name } = useProfile()
  const { plan } = CURRENT_USER

  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-full bg-chip text-ui font-semibold text-ink"
      >
        {getInitials(name)}
      </span>
      <span className="sr-only md:hidden">Signed in as {name}</span>
      <div className="hidden min-w-0 md:block">
        <p className="truncate text-ui font-semibold text-ink">{name}</p>
        <p className="truncate text-label text-muted">{plan}</p>
      </div>
    </div>
  )
}
