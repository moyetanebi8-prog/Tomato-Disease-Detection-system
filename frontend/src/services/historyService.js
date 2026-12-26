
const STORAGE_KEY = 'tomato_disease_prediction_history'

// Retrieve saved prediction records.
export function getPredictionHistory() {
  try {
    const savedHistory = localStorage.getItem(STORAGE_KEY)

    if (!savedHistory) {
      return []
    }

    const history = JSON.parse(savedHistory)

    return Array.isArray(history) ? history : []
  } catch (error) {
    console.error('Unable to read prediction history:', error)
    return []
  }
}

// Save a new prediction.
export function savePrediction(prediction) {
  const history = getPredictionHistory()

  const newRecord = {
    id: crypto.randomUUID(),
    predicted_disease: prediction.predicted_disease,
    confidence: prediction.confidence,
    created_at: new Date().toISOString(),
  }

  const updatedHistory = [newRecord, ...history]

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedHistory)
  )

  return newRecord
}

// Delete one prediction record.
export function deletePrediction(id) {
  const history = getPredictionHistory()

  const updatedHistory = history.filter(
    (record) => record.id !== id
  )

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedHistory)
  )

  return updatedHistory
}

// Delete all prediction records.
export function clearPredictionHistory() {
  localStorage.removeItem(STORAGE_KEY)
}
