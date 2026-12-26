
const STORAGE_KEY = 'tomato_care_app_settings'

const DEFAULT_SETTINGS = {
  displayName: 'Administrator',
  theme: 'light',
  showConfidence: true,
  confirmBeforeClearing: true,
}

// Retrieve saved application settings.
export function getSettings() {
  try {
    const savedSettings = localStorage.getItem(STORAGE_KEY)

    if (!savedSettings) {
      return { ...DEFAULT_SETTINGS }
    }

    const settings = JSON.parse(savedSettings)

    return {
      ...DEFAULT_SETTINGS,
      ...settings,
    }
  } catch (error) {
    console.error('Unable to read application settings:', error)
    return { ...DEFAULT_SETTINGS }
  }
}

// Save application settings.
export function saveSettings(settings) {
  const updatedSettings = {
    ...DEFAULT_SETTINGS,
    ...settings,
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedSettings)
  )

  return updatedSettings
}

// Restore default application settings.
export function resetSettings() {
  localStorage.removeItem(STORAGE_KEY)

  return { ...DEFAULT_SETTINGS }
}
