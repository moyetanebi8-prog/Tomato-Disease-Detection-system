
import { useState } from 'react'

import {
  History as HistoryIcon,
  Trash2,
  Leaf,
  Clock,
  Percent,
} from 'lucide-react'

import {
  getPredictionHistory,
  deletePrediction,
  clearPredictionHistory,
} from '../services/historyService'

function History() {
  const [records, setRecords] = useState(
  () => getPredictionHistory()
)

  const handleDelete = (id) => {
    const updatedHistory = deletePrediction(id)
    setRecords(updatedHistory)
  }

  const handleClearAll = () => {
    if (records.length === 0) return

    const confirmed = window.confirm(
      'Are you sure you want to delete all prediction history?'
    )

    if (!confirmed) return

    clearPredictionHistory()
    setRecords([])
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleString()
  }

  return (
    <div className="dashboard-page history-page">
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h3>Prediction History</h3>
            <p>
              Review and manage your previous tomato disease predictions.
            </p>
          </div>

          {records.length > 0 && (
            <button
              type="button"
              className="detection-secondary-button"
              onClick={handleClearAll}
            >
              <Trash2 size={17} />
              Clear All
            </button>
          )}
        </div>

        <div className="history-summary">
          <div className="stat-card">
            <div className="stat-icon green">
              <HistoryIcon size={21} />
            </div>
            <div>
              <span>Total Predictions</span>
              <h3>{records.length}</h3>
            </div>
          </div>
        </div>

        {records.length === 0 ? (
          <div className="history-empty-state">
            <div className="history-empty-icon">
              <Leaf size={35} />
            </div>

            <h3>No Prediction History Yet</h3>

            <p>
              Your completed tomato disease analyses will
              appear here automatically.
            </p>
          </div>
        ) : (
          <div className="history-list">
            {records.map((record) => (
              <article className="history-record" key={record.id}>
                <div className="history-record-icon">
                  <Leaf size={23} />
                </div>

                <div className="history-record-details">
                  <h4>{record.predicted_disease}</h4>

                  <span>
                    <Clock size={14} />
                    {formatDate(record.created_at)}
                  </span>
                </div>

                <div className="history-confidence">
                  <span>Confidence</span>
                  <strong>
                    <Percent size={15} />
                    {Number(record.confidence).toFixed(2)}%
                  </strong>
                </div>

                <button
                  type="button"
                  className="history-delete-button"
                  onClick={() => handleDelete(record.id)}
                  aria-label={`Delete ${record.predicted_disease} prediction`}
                  title="Delete prediction"
                >
                  <Trash2 size={18} />
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default History
