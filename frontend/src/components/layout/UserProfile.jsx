import { CURRENT_USER } from '../../config/app'

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function UserProfile({ user = CURRENT_USER }) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-full bg-chip text-ui font-semibold text-ink"
      >
        {getInitials(user.name)}
      </span>
      <span className="sr-only md:hidden">Signed in as {user.name}</span>
      <div className="hidden min-w-0 md:block">
        <p className="truncate text-ui font-semibold text-ink">{user.name}</p>
        <p className="truncate text-label text-muted">{user.plan}</p>
      </div>
    </div>
  )
}
