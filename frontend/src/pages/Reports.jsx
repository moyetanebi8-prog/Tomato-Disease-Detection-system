
import { useMemo, useState } from 'react'
import {
  Activity,
  Download,
  FileBarChart,
  HeartPulse,
  Leaf,
  Microscope,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'

import { getPredictionHistory } from '../services/historyService'

const DATE_FILTERS = [
  { label: 'All Time', value: 'all' },
  { label: 'Last 7 Days', value: '7' },
  { label: 'Last 30 Days', value: '30' },
]

function Reports() {
  const [records] = useState(() => getPredictionHistory())
  const [dateFilter, setDateFilter] = useState('all')

  const filteredRecords = useMemo(() => {
    if (dateFilter === 'all') {
      return records
    }

    const days = Number(dateFilter)
    const now = new Date()
    const cutoff = new Date(now)

    cutoff.setDate(now.getDate() - days)

    return records.filter((record) => {
      const date = new Date(record.created_at)

      return (
        !Number.isNaN(date.getTime()) &&
        date >= cutoff &&
        date <= now
      )
    })
  }, [records, dateFilter])

  const analytics = useMemo(() => {
    const total = filteredRecords.length

    const healthy = filteredRecords.filter(
      (record) => record.predicted_disease === 'Healthy'
    ).length

    const diseased = total - healthy

    const averageConfidence = total
      ? filteredRecords.reduce(
          (sum, record) => sum + Number(record.confidence || 0),
          0
        ) / total
      : 0

    const diseaseCounts = filteredRecords.reduce(
      (counts, record) => {
        const disease = record.predicted_disease || 'Unknown'
        counts[disease] = (counts[disease] || 0) + 1
        return counts
      },
      {}
    )

    const diseaseBreakdown = Object.entries(diseaseCounts)
      .map(([name, count]) => ({
        name,
        count,
        percentage: total ? (count / total) * 100 : 0,
      }))
      .sort((a, b) => b.count - a.count)

    return {
      total,
      healthy,
      diseased,
      healthyPercentage: total ? (healthy / total) * 100 : 0,
      diseasedPercentage: total ? (diseased / total) * 100 : 0,
      averageConfidence,
      diseaseBreakdown,
    }
  }, [filteredRecords])

  const exportCSV = () => {
    if (!filteredRecords.length) return

    const headers = [
      'Prediction ID',
      'Predicted Disease',
      'Confidence (%)',
      'Date and Time',
    ]

    const escapeCSV = (value) => {
      const text = String(value ?? '')
      return `"${text.replace(/"/g, '""')}"`
    }

    const rows = filteredRecords.map((record) => [
      record.id,
      record.predicted_disease,
      record.confidence,
      record.created_at,
    ])

    const csvContent = [
      headers.map(escapeCSV).join(','),
      ...rows.map((row) => row.map(escapeCSV).join(',')),
    ].join('\n')

    const blob = new Blob(
      ['\uFEFF' + csvContent],
      { type: 'text/csv;charset=utf-8;' }
    )

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `tomato-disease-report-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`

    document.body.appendChild(link)
    link.click()
    link.remove()

    URL.revokeObjectURL(url)
  }

  return (
    <div className="dashboard-page reports-page">

      {/* PAGE INTRODUCTION */}
      <section className="reports-intro">
        <div>
          <span className="reports-eyebrow">
            <FileBarChart size={14} />
            ANALYTICS CENTER
          </span>

          <h2>Reports and Analytics</h2>

          <p>
            Monitor tomato disease detection activity and analyze
            prediction results from your saved records.
          </p>
        </div>

        <button
          type="button"
          className="reports-export-button"
          onClick={exportCSV}
          disabled={!filteredRecords.length}
        >
          <Download size={17} />
          Export CSV
        </button>
      </section>

      {/* DATE FILTER */}
      <section className="reports-filter-bar">
        <div>
          <strong>Report Period</strong>
          <span>Choose the records to include in your analysis.</span>
        </div>

        <select
          value={dateFilter}
          onChange={(event) => setDateFilter(event.target.value)}
          aria-label="Filter report by date"
        >
          {DATE_FILTERS.map((filter) => (
            <option key={filter.value} value={filter.value}>
              {filter.label}
            </option>
          ))}
        </select>
      </section>

      {/* SUMMARY STATISTICS */}
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h3>Prediction Overview</h3>
            <p>Summary of the selected prediction records.</p>
          </div>
        </div>

        <div className="statistics-grid reports-statistics-grid">

          <div className="stat-card">
            <div className="stat-icon green">
              <Activity size={20} />
            </div>
            <span className="reports-stat-label">Total Predictions</span>
            <h3>{analytics.total}</h3>
            <p>Saved prediction records</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <ShieldCheck size={20} />
            </div>
            <span className="reports-stat-label">Healthy Results</span>
            <h3>{analytics.healthy}</h3>
            <p>{analytics.healthyPercentage.toFixed(1)}% of predictions</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <Microscope size={20} />
            </div>
            <span className="reports-stat-label">Diseased Results</span>
            <h3>{analytics.diseased}</h3>
            <p>{analytics.diseasedPercentage.toFixed(1)}% of predictions</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">
              <TrendingUp size={20} />
            </div>
            <span className="reports-stat-label">Average Confidence</span>
            <h3>{analytics.total
              ? `${analytics.averageConfidence.toFixed(1)}%`
              : '—'}
            </h3>
            <p>Across selected predictions</p>
          </div>

        </div>
      </section>

      {/* EMPTY STATE */}
      {!analytics.total ? (
        <section className="dashboard-panel reports-empty-state">
          <div className="reports-empty-icon">
            <FileBarChart size={30} />
          </div>

          <h3>No prediction data available</h3>

          <p>
            There are no saved predictions for this period.
            Perform a disease detection to start generating reports.
          </p>
        </section>
      ) : (
        <>
          {/* HEALTH DISTRIBUTION */}
          <section className="dashboard-bottom reports-chart-grid">

            <div className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h3>Plant Health Distribution</h3>
                  <p>Healthy and diseased prediction results.</p>
                </div>

                <HeartPulse size={19} color="#237a45" />
              </div>

              <div className="reports-health-chart">

                <div className="reports-health-item">
                  <div className="reports-chart-label">
                    <span>
                      <span className="reports-dot healthy-dot" />
                      Healthy
                    </span>
                    <strong>{analytics.healthy}</strong>
                  </div>

                  <div className="reports-progress-track">
                    <div
                      className="reports-progress-fill healthy-fill"
                      style={{
                        width: `${analytics.healthyPercentage}%`,
                      }}
                    />
                  </div>

                  <span className="reports-percentage">
                    {analytics.healthyPercentage.toFixed(1)}%
                  </span>
                </div>

                <div className="reports-health-item">
                  <div className="reports-chart-label">
                    <span>
                      <span className="reports-dot diseased-dot" />
                      Diseased
                    </span>
                    <strong>{analytics.diseased}</strong>
                  </div>

                  <div className="reports-progress-track">
                    <div
                      className="reports-progress-fill diseased-fill"
                      style={{
                        width: `${analytics.diseasedPercentage}%`,
                      }}
                    />
                  </div>

                  <span className="reports-percentage">
                    {analytics.diseasedPercentage.toFixed(1)}%
                  </span>
                </div>

              </div>

              <div className="reports-chart-footer">
                <span>Total analyzed records</span>
                <strong>{analytics.total}</strong>
              </div>
            </div>

            {/* CONFIDENCE ANALYSIS */}
            <div className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h3>Prediction Confidence</h3>
                  <p>Average model confidence for saved results.</p>
                </div>

                <TrendingUp size={19} color="#237a45" />
              </div>

              <div className="reports-confidence-content">
                <div className="reports-confidence-value">
                  {analytics.averageConfidence.toFixed(1)}
                  <span>%</span>
                </div>

                <div className="reports-confidence-track">
                  <div
                    className="reports-confidence-fill"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, analytics.averageConfidence)
                      )}%`,
                    }}
                  />
                </div>

                <p>
                  Average confidence across {analytics.total} prediction
                  {analytics.total === 1 ? '' : 's'}.
                </p>
              </div>
            </div>

          </section>

          {/* DISEASE BREAKDOWN */}
          <section className="dashboard-panel reports-disease-panel">
            <div className="panel-heading">
              <div>
                <h3>Disease Frequency Analysis</h3>
                <p>Distribution of each detected disease in your records.</p>
              </div>

              <Leaf size={19} color="#237a45" />
            </div>

            <div className="reports-disease-list">
              {analytics.diseaseBreakdown.map((disease) => (
                <div
                  className="reports-disease-item"
                  key={disease.name}
                >
                  <div className="reports-disease-details">
                    <strong>{disease.name}</strong>
                    <span>
                      {disease.count} {disease.count === 1
                        ? 'prediction'
                        : 'predictions'}
                    </span>
                  </div>

                  <div className="reports-disease-bar-track">
                    <div
                      className="reports-disease-bar"
                      style={{
                        width: `${disease.percentage}%`,
                      }}
                    />
                  </div>

                  <strong className="reports-disease-percentage">
                    {disease.percentage.toFixed(1)}%
                  </strong>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

    </div>
  )
}

export default Reports
