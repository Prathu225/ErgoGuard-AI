const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/
const MAX_NAME_LENGTH = 60

// Returns an object of error messages keyed by "section.field". Empty means valid.
export function validateSettings(settings) {
  const errors = {}

  const name = settings.profile.name.trim()
  if (!name) {
    errors['profile.name'] = 'Enter a display name.'
  } else if (name.length > MAX_NAME_LENGTH) {
    errors['profile.name'] = `Keep the name under ${MAX_NAME_LENGTH} characters.`
  }

  if (!EMAIL_PATTERN.test(settings.profile.email.trim())) {
    errors['profile.email'] = 'Enter a valid email address, such as name@example.com.'
  }

  const { notifications } = settings
  if (notifications.quietHoursEnabled) {
    const startValid = TIME_PATTERN.test(notifications.quietHoursStart)
    const endValid = TIME_PATTERN.test(notifications.quietHoursEnd)
    if (!startValid) errors['notifications.quietHoursStart'] = 'Use a 24-hour time such as 22:00.'
    if (!endValid) errors['notifications.quietHoursEnd'] = 'Use a 24-hour time such as 07:00.'
    if (startValid && endValid && notifications.quietHoursStart === notifications.quietHoursEnd) {
      errors['notifications.quietHoursEnd'] = 'The end time must be different from the start time.'
    }
  }

  return errors
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0
}
