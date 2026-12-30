import Button from '../../../components/ui/Button'
import Card from '../../../components/ui/Card'

// Sticky footer with the save state. Its status text is announced to screen readers.
export default function SaveBar({ isDirty, isValid, saving, message, onSave, onDiscard }) {
  let statusText = message ?? 'All changes are saved for this session.'
  if (isDirty) statusText = isValid ? 'You have unsaved changes.' : 'Fix the highlighted fields to save.'

  return (
    <div className="sticky bottom-4 z-20">
      <Card className="flex flex-col gap-3 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <p role="status" aria-live="polite" className="text-ui font-semibold text-ink">
          {statusText}
        </p>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={onDiscard} disabled={!isDirty || saving}>
            Discard
          </Button>
          <Button onClick={onSave} disabled={!isDirty || !isValid || saving}>
            {saving ? 'Saving...' : 'Save changes'}
          </Button>
        </div>
      </Card>
    </div>
  )
}
