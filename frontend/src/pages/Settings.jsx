
import { useOutletContext } from 'react-router-dom'
import {
  User,
  Palette,
  Eye,
  Database,
  Brain,
  RotateCcw,
} from 'lucide-react'

import { getPredictionHistory, clearPredictionHistory } from '../services/historyService'

function Settings() {
  const { settings, updateSettings } = useOutletContext()

  const predictionCount = getPredictionHistory().length

  const handleNameChange = (event) => {
    updateSettings({
      displayName: event.target.value,
    })
  }

  const handleThemeChange = (event) => {
    updateSettings({
      theme: event.target.value,
    })
  }

  const handleConfidenceChange = (event) => {
    updateSettings({
      showConfidence: event.target.checked,
    })
  }

  const handleConfirmationChange = (event) => {
    updateSettings({
      confirmBeforeClearing: event.target.checked,
    })
  }

  const handleReset = () => {
    const confirmed = window.confirm(
      'Are you sure you want to restore the default settings?'
    )

    if (!confirmed) return

    updateSettings({
      displayName: 'Administrator',
      theme: 'light',
      showConfidence: true,
      confirmBeforeClearing: true,
    })
  }

  const handleClearHistory = () => {
    if (predictionCount === 0) return

    const confirmed = window.confirm(
      'Are you sure you want to permanently delete all prediction history?'
    )

    if (!confirmed) return

    clearPredictionHistory()
    window.location.reload()
  }

  return (
    <div className="dashboard-page settings-page">
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h3>Application Settings</h3>
            <p>Manage your TomatoCare application preferences.</p>
          </div>

          <button
            type="button"
            className="detection-secondary-button"
            onClick={handleReset}
          >
            <RotateCcw size={16} />
            Reset Settings
          </button>
        </div>

        <div className="settings-grid">
          <section className="settings-card">
            <div className="settings-card-heading">
              <User size={20} />
              <div>
                <h3>Profile</h3>
                <p>Manage your administrator profile.</p>
              </div>
            </div>

            <label className="settings-field">
              <span>Display Name</span>
              <input
                type="text"
                value={settings.displayName}
                onChange={handleNameChange}
                placeholder="Enter display name"
                maxLength={40}
              />
            </label>
          </section>

          <section className="settings-card">
            <div className="settings-card-heading">
              <Palette size={20} />
              <div>
                <h3>Appearance</h3>
                <p>Choose your preferred application theme.</p>
              </div>
            </div>

            <label className="settings-field">
              <span>Application Theme</span>
              <select
                value={settings.theme}
                onChange={handleThemeChange}
              >
                <option value="light">Light Mode</option>
                <option value="dark">Dark Mode</option>
              </select>
            </label>
          </section>

          <section className="settings-card">
            <div className="settings-card-heading">
              <Eye size={20} />
              <div>
                <h3>Prediction Preferences</h3>
                <p>Control how prediction results are displayed.</p>
              </div>
            </div>

            <label className="settings-toggle">
              <div>
                <strong>Show Confidence Values</strong>
                <p>Display prediction confidence percentages.</p>
              </div>

              <input
                type="checkbox"
                checked={settings.showConfidence}
                onChange={handleConfidenceChange}
              />
            </label>

            <label className="settings-toggle">
              <div>
                <strong>Confirm Before Clearing</strong>
                <p>Ask for confirmation before deleting history.</p>
              </div>

              <input
                type="checkbox"
                checked={settings.confirmBeforeClearing}
                onChange={handleConfirmationChange}
              />
            </label>
          </section>

          <section className="settings-card">
            <div className="settings-card-heading">
              <Database size={20} />
              <div>
                <h3>Data Management</h3>
                <p>Manage your saved prediction records.</p>
              </div>
            </div>

            <div className="settings-data-count">
              <span>Saved Predictions</span>
              <strong>{predictionCount}</strong>
            </div>

            <button
              type="button"
              className="settings-danger-button"
              onClick={handleClearHistory}
              disabled={predictionCount === 0}
            >
              Clear Prediction History
            </button>
          </section>

          <section className="settings-card settings-model-card">
            <div className="settings-card-heading">
              <Brain size={20} />
              <div>
                <h3>Model Information</h3>
                <p>Details about the tomato disease detection model.</p>
              </div>
            </div>

            <div className="settings-model-details">
              <div>
                <span>Architecture</span>
                <strong>Custom Convolutional Neural Network (CNN)</strong>
              </div>

              <div>
                <span>Input Image Size</span>
                <strong>128 × 128 pixels</strong>
              </div>

              <div>
                <span>Supported Classes</span>
                <strong>10 Tomato Disease Classes</strong>
              </div>

              <div>
                <span>Test Accuracy</span>
                <strong>92.66%</strong>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  )
}

export default Settings
