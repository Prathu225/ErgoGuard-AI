/*
 * MOCK DATA for the Settings page. Nothing here is stored on a server.
 * The settings service keeps a session-only copy in memory, so values survive
 * navigating between pages but reset when the page is reloaded.
 */

export const DEFAULT_SETTINGS = {
  profile: {
    name: 'Maya Lin',
    email: 'maya.lin@example.com',
  },
  monitoring: {
    startOnLaunch: false,
    postureSensitivity: 'balanced',
    alertDelaySeconds: 30,
  },
  notifications: {
    breakRemindersEnabled: true,
    breakIntervalMinutes: 45,
    breakDurationMinutes: 5,
    postureAlertsEnabled: true,
    eyeStrainAlertsEnabled: true,
    quietHoursEnabled: false,
    quietHoursStart: '22:00',
    quietHoursEnd: '07:00',
  },
  appearance: {
    theme: 'light',
    language: 'en-US',
    distanceUnit: 'cm',
  },
  privacy: {
    historyRetentionDays: 90,
  },
}

// Read-only account details shown on the Profile section.
export const MOCK_ACCOUNT = {
  plan: 'Pro Plan',
}

export const APP_INFO = {
  name: 'ErgoGuard AI',
  version: '1.0.0',
  build: 'Phase 2 frontend preview',
}
