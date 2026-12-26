const API_BASE_URL = '/api'

export async function predictDisease(imageFile) {
  if (!imageFile) {
    throw new Error('Please select a tomato leaf image.')
  }

  const formData = new FormData()
  formData.append('image', imageFile)

  let response

  try {
    response = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST',
      body: formData,
    })
  } catch {
    throw new Error(
      'Unable to connect to the prediction server. Please check that the Flask backend is running.'
    )
  }

  let data

  try {
    data = await response.json()
  } catch {
    throw new Error('The prediction server returned an invalid response.')
  }

  if (!response.ok || data.status !== 'success') {
    throw new Error(
      data.message || 'Disease prediction failed. Please try again.'
    )
  }

  if (
    !data.prediction ||
    typeof data.prediction.predicted_disease !== 'string' ||
    typeof data.prediction.confidence !== 'number'
  ) {
    throw new Error('The prediction server returned incomplete results.')
  }

  return data.prediction
}
