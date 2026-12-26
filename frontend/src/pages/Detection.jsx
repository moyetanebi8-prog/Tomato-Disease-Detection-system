
import { useEffect, useRef, useState } from 'react'

import {
  Upload,
  ImagePlus,
  Camera,
  CameraOff,
  Leaf,
  ShieldCheck,
  ScanSearch,
  X,
} from 'lucide-react'
import { predictDisease } from '../services/predictionService'
import { savePrediction } from '../services/historyService'

const MAX_FILE_SIZE = 10 * 1024 * 1024

const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
]

function Detection() {
  const fileInputRef = useRef(null)
  const videoRef = useRef(null)
  const streamRef = useRef(null)

const [isCameraOpen, setIsCameraOpen] = useState(false)
const [isAnalyzing, setIsAnalyzing] = useState(false)
const [prediction, setPrediction] = useState(null)

  const [selectedImage, setSelectedImage] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [error, setError] = useState('')
  const [isDragging, setIsDragging] = useState(false)

 useEffect(() => {
  return () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
    }
  }
}, [previewUrl])

  const handleImageSelection = (file) => {
    setError('')
    setPrediction(null)

    if (!file) return

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setError('Please select a JPG, JPEG, or PNG image.')
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('Image size must not exceed 10 MB.')
      return
    }

   setSelectedImage(file)
setPreviewUrl(URL.createObjectURL(file))
  }

  const handleFileInput = (event) => {
    const file = event.target.files?.[0]

    handleImageSelection(file)

    // Allow selecting the same file again.
    event.target.value = ''
  }

  const handleDragOver = (event) => {
    event.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (event) => {
    event.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)

    const file = event.dataTransfer.files?.[0]

    handleImageSelection(file)
  }

  const handleClearImage = () => {
    setSelectedImage(null)
    setError('')
    setPrediction(null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

 const handleAnalyze = async () => {
  if (!selectedImage || isAnalyzing) return

  setError('')
  setPrediction(null)
  setIsAnalyzing(true)

  try {
    const result = await predictDisease(selectedImage)

    savePrediction(result)
    setPrediction(result)
  } catch (analysisError) {
    setError(analysisError.message)
  } finally {
    setIsAnalyzing(false)
  }
}

  const stopCamera = () => {
  if (streamRef.current) {
    streamRef.current.getTracks().forEach((track) => {
      track.stop()
    })

    streamRef.current = null
  }

  setIsCameraOpen(false)
}

const openCamera = async () => {
  setError('')

  if (!navigator.mediaDevices?.getUserMedia) {
    setError('Camera access is not supported by this browser.')
    return
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: 'environment',
      },
      audio: false,
    })

    streamRef.current = stream
    setIsCameraOpen(true)
  } catch (cameraError) {
    console.error('Camera error:', cameraError)

    setError(
      'Unable to access the camera. Please allow camera permission and try again.'
    )
  }
}

useEffect(() => {
  if (isCameraOpen && videoRef.current && streamRef.current) {
    videoRef.current.srcObject = streamRef.current
  }
}, [isCameraOpen])

const capturePhoto = () => {
  const video = videoRef.current

  if (!video || !video.videoWidth) {
    setError('Camera is not ready. Please try again.')
    return
  }

  const canvas = document.createElement('canvas')

  canvas.width = video.videoWidth
  canvas.height = video.videoHeight

  const context = canvas.getContext('2d')

  context.drawImage(
    video,
    0,
    0,
    canvas.width,
    canvas.height
  )

  canvas.toBlob((blob) => {
    if (!blob) {
      setError('Unable to capture the photograph.')
      return
    }

    const capturedFile = new File(
      [blob],
      `tomato-leaf-${Date.now()}.jpg`,
      { type: 'image/jpeg' }
    )

    stopCamera()
    handleImageSelection(capturedFile)
  }, 'image/jpeg', 0.95)
}

useEffect(() => {
  return () => {
    streamRef.current?.getTracks().forEach((track) => {
      track.stop()
    })
  }
}, [])
  return (
    <div className="detection-page">

      <section className="detection-intro">
        <div>
          <h2>Tomato Leaf Disease Analysis</h2>
          <p>
            Upload or capture a clear image of a tomato leaf
            to identify possible diseases using our AI model.
          </p>
        </div>

        <div className="detection-info-badge">
          <ShieldCheck size={17} />
          Custom-trained CNN model
        </div>
      </section>

      <section className="detection-workspace">

        <div className="detection-card">
          <div className="detection-card-heading">
            <h3>Upload Leaf Image</h3>
            <p>
              Select a tomato leaf photograph for disease
              detection and analysis.
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleFileInput}
            hidden
                   />

          {isCameraOpen ? (
            <div className="camera-preview-container">
              <video
                ref={videoRef}
                className="camera-preview"
                autoPlay
                playsInline
                muted
              />

              <div className="detection-actions">
                <button
                  type="button"
                  className="detection-primary-button"
                  onClick={capturePhoto}
                >
                  <Camera size={18} />
                  Capture Photo
                </button>

                <button
                  type="button"
                  className="detection-secondary-button"
                  onClick={stopCamera}
                >
                  <CameraOff size={18} />
                  Close Camera
                </button>
              </div>
            </div>
          ) : !selectedImage ? (
            <div
              className={`upload-zone ${isDragging ? 'drag-active' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="upload-icon">
                <ImagePlus size={29} />
              </div>

              <h4>Choose a tomato leaf image</h4>

              <p>
                Drag and drop your image here, or browse
                files from your device.
              </p>

              <button
                type="button"
                className="upload-button"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={17} />
                Browse Images
              </button>

         <button
          type="button"
          className="detection-secondary-button"
          onClick={openCamera}
         >
        <Camera size={18} />
           Use Camera
        </button>
              <span className="upload-hint">
                Supported formats: JPG, JPEG, PNG · Maximum 10 MB
              </span>
            </div>
          ) : (
            <div className="image-preview-container">
              <img
                src={previewUrl}
                alt="Selected tomato leaf"
                className="image-preview"
              />

              <button
                type="button"
                className="preview-remove-button"
                onClick={handleClearImage}
                aria-label="Remove selected image"
              >
                <X size={19} />
              </button>
            </div>
          )}

          {selectedImage && (
            <div className="upload-hint">
              Selected image: {selectedImage.name}
            </div>
          )}

          {error && (
            <div className="detection-message error" role="alert">
              {error}
            </div>
          )}

          {prediction && (
  <div className="detection-result">
    <div className="detection-result-heading">
      <Leaf size={22} />
      <h3>Analysis Results</h3>
    </div>

    <div className="detection-result-content">
      <span>Predicted Disease</span>
      <h2>{prediction.predicted_disease}</h2>

      <div className="confidence-information">
        <span>Prediction Confidence</span>
        <strong>{prediction.confidence.toFixed(2)}%</strong>
      </div>
    </div>
  </div>
)}

          <div className="detection-actions">
            <button
  type="button"
  className="detection-primary-button"
  onClick={handleAnalyze}
  disabled={!selectedImage || isAnalyzing}
>
  <ScanSearch size={18} />
  {isAnalyzing ? 'Analyzing...' : 'Analyze Leaf'}
</button>

            <button
              type="button"
              className="detection-secondary-button"
              onClick={handleClearImage}
              disabled={!selectedImage}
            >
              <X size={17} />
              Clear Image
            </button>
          </div>
        </div>

        <aside className="detection-side-panel">

          <div className="detection-tip">
            <div className="detection-tip-heading">
              <Leaf size={19} />
              <h4>Image Capture Tips</h4>
            </div>

            <ul>
              <li>Capture a clear and focused leaf image.</li>
              <li>Use sufficient natural lighting.</li>
              <li>Keep the affected leaf area visible.</li>
              <li>Avoid blurry or very dark photographs.</li>
              <li>Include only the tomato leaf when possible.</li>
            </ul>
          </div>

          <div className="detection-card">
            <div className="detection-card-heading">
              <h3>How It Works</h3>
              <p>
                Follow these steps to analyze a tomato leaf.
              </p>
            </div>

            <div className="detection-steps">
              <div className="detection-step">
                <div className="detection-step-number">1</div>
                <div>
                  <strong>Upload or Capture</strong>
                  <span>
                    Select an image or use your camera.
                  </span>
                </div>
              </div>

              <div className="detection-step">
                <div className="detection-step-number">2</div>
                <div>
                  <strong>AI Analysis</strong>
                  <span>
                    Our custom CNN analyzes the leaf image.
                  </span>
                </div>
              </div>

              <div className="detection-step">
                <div className="detection-step-number">3</div>
                <div>
                  <strong>View Results</strong>
                  <span>
                    Review the predicted disease and confidence.
                  </span>
                </div>
              </div>
            </div>
          </div>

        </aside>
      </section>
    </div>
  )
}

export default Detection
