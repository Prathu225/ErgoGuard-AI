import Badge from '../../../components/ui/Badge'
import TextField from '../../../components/ui/TextField'
import { UserIcon } from '../../../components/icons/SettingsIcons'
import SettingsSection from './SettingsSection'
import { MOCK_ACCOUNT } from '../data/settingsMock'
import { getInitials } from '../../../lib/initials'

export default function ProfileSection({ draft, errors, update }) {
  return (
    <SettingsSection
      id="profile"
      title="Profile"
      description="Your name and contact details. Shown in the top bar and on reports."
      icon={UserIcon}
    >
      <div className="flex flex-col gap-6 py-5 first:pt-0 last:pb-0 md:flex-row md:items-start">
        <span
          aria-hidden="true"
          className="grid size-16 shrink-0 place-items-center rounded-card bg-chip font-heading text-heading font-bold text-ink"
        >
          {getInitials(draft.profile.name)}
        </span>
        <div className="grid w-full gap-5 md:grid-cols-2">
          <TextField
            id="profile-name"
            label="Display name"
            value={draft.profile.name}
            onChange={(value) => update('profile', 'name', value)}
            error={errors['profile.name']}
            autoComplete="name"
            maxLength={80}
          />
          <TextField
            id="profile-email"
            label="Email address"
            type="email"
            value={draft.profile.email}
            onChange={(value) => update('profile', 'email', value)}
            error={errors['profile.email']}
            autoComplete="email"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-ui font-semibold text-ink">Plan</p>
          <p className="mt-1 text-caption text-body">Plan changes are managed through your account.</p>
        </div>
        <Badge tone="teal">{MOCK_ACCOUNT.plan}</Badge>
      </div>
    </SettingsSection>
  )
}
