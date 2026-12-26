
import { useState } from 'react'

import {
  ScanSearch,
  Leaf,
  Activity,
  TrendingUp,
  ArrowRight,
  Clock3,
  CalendarDays,
} from 'lucide-react'

import { Link, useOutletContext } from 'react-router-dom'

import { getPredictionHistory } from '../services/historyService'

function Dashboard() {
 const { settings } = useOutletContext()
  const [records] = useState(() => getPredictionHistory())

  const totalPredictions = records.length

  const healthyPredictions = records.filter(
    (record) => record.predicted_disease === 'Healthy'
  ).length

  const diseasedPredictions = totalPredictions - healthyPredictions

  const recentPredictions = records.slice(0, 5)

  const formatDate = (date) => {
    return new Date(date).toLocaleString()
  }

  return (
    <div className="dashboard-page">

      <section className="welcome-section">
        <div>
          <span className="welcome-label">TOMATO PLANT HEALTH</span>

          <h2>Welcome to TomatoCare</h2>

          <p>
            Monitor tomato plant health and identify diseases
            using our custom-trained AI model.
          </p>

          <Link to="/detection" className="primary-button">
            <ScanSearch size={19} />
            Start Disease Detection
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="welcome-illustration">
          <Leaf size={100} strokeWidth={1.2} />
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h3>System Overview</h3>
            <p>Summary of the disease detection system.</p>
          </div>
        </div>

        <div className="statistics-grid">

          <div className="stat-card">
            <div className="stat-icon green">
              <Activity size={22} />
            </div>

            <span>Total Predictions</span>
            <h3>{totalPredictions}</h3>
            <small>Predictions recorded</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <Leaf size={22} />
            </div>

            <span>Healthy Plants</span>
            <h3>{healthyPredictions}</h3>
            <small>Healthy leaf predictions</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <TrendingUp size={22} />
            </div>

            <span>Diseased Plants</span>
            <h3>{diseasedPredictions}</h3>
            <small>Disease predictions</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">
              <ScanSearch size={22} />
            </div>

            <span>Model Test Accuracy</span>
            <h3>92.66%</h3>
            <small>Controlled model evaluation</small>
          </div>

        </div>
      </section>

      <section className="dashboard-bottom">

        <div className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Predictions</h3>
              <p>Your latest disease detection activity.</p>
            </div>

            <Link to="/history" className="text-link">
              View History <ArrowRight size={16} />
            </Link>
          </div>

          {recentPredictions.length === 0 ? (
            <div className="empty-state">
              <Clock3 size={35} />

              <h4>No predictions yet</h4>

              <p>
                Your disease detection history will appear here
                after your first prediction.
              </p>
            </div>
          ) : (
            <div className="recent-predictions-list">
              {recentPredictions.map((record) => (
                <div className="recent-prediction-item" key={record.id}>
                  <div className="recent-prediction-icon">
                    <Leaf size={20} />
                  </div>

                  <div className="recent-prediction-details">
                    <strong>{record.predicted_disease}</strong>

                    <span>
                      <CalendarDays size={13} />
                      {formatDate(record.created_at)}
                    </span>
                  </div>

                  {settings.showConfidence && (
                <div className="recent-prediction-confidence">
               {Number(record.confidence).toFixed(2)}%
           </div>
          )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-panel quick-panel">
          <div className="panel-heading">
            <div>
              <h3>Quick Actions</h3>
              <p>Access important system features.</p>
            </div>
          </div>

          <Link to="/detection" className="quick-action">
            <div className="quick-action-icon">
              <ScanSearch size={21} />
            </div>

            <div>
              <strong>Detect Disease</strong>
              <span>Analyze a tomato leaf image</span>
            </div>

            <ArrowRight size={18} />
          </Link>

          <Link to="/diseases" className="quick-action">
            <div className="quick-action-icon">
              <Leaf size={21} />
            </div>

            <div>
              <strong>Explore Diseases</strong>
              <span>Learn about the 10 disease classes</span>
            </div>

            <ArrowRight size={18} />
          </Link>

          <Link to="/reports" className="quick-action">
            <div className="quick-action-icon">
              <TrendingUp size={21} />
            </div>

            <div>
              <strong>View Reports</strong>
              <span>Explore prediction statistics</span>
            </div>

            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

    </div>
  )
}

export default Dashboard
