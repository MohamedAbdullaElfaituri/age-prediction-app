import { useState, useRef, useCallback, useEffect } from 'react'
import { Upload, Camera, X, RefreshCw, Activity, CheckCircle2 } from 'lucide-react'
import Button from './Button'
import './PredictionSection.css'

const PredictionSection = ({ externalMode = null }) => {
  const [mode, setMode] = useState(externalMode || 'idle')
  const [dragActive, setDragActive] = useState(false)
  const [imageSrc, setImageSrc] = useState(null)
  const [resultAge, setResultAge] = useState(null)
  const [stream, setStream] = useState(null)

  const videoRef = useRef(null)
  const fileInputRef = useRef(null)

  useEffect(() => {
    if (mode === 'camera' && videoRef.current && stream) {
      videoRef.current.srcObject = stream
    }
  }, [mode, stream])

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [stream])

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
      })

      setStream(mediaStream)
      setMode('camera')
    } catch (err) {
      console.error('Error accessing camera:', err)
      alert('Could not access the camera. Please ensure permissions are granted.')
    }
  }

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
  }, [stream])

  const capturePhoto = () => {
    if (!videoRef.current) return

    const canvas = document.createElement('canvas')
    canvas.width = videoRef.current.videoWidth
    canvas.height = videoRef.current.videoHeight

    const ctx = canvas.getContext('2d')
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height)

    const dataUrl = canvas.toDataURL('image/jpeg')
    setImageSrc(dataUrl)
    setResultAge(null)
    stopCamera()
    setMode('upload')
  }

  const cancelCamera = () => {
    stopCamera()
    setMode('idle')
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e) => {
    e.preventDefault()

    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file) => {
    if (!file.type.match('image.*')) {
      alert('Please upload an image file.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be smaller than 5MB.')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      setImageSrc(e.target.result)
      setResultAge(null)
      setMode('upload')
    }
    reader.readAsDataURL(file)
  }

  const predictAge = async () => {
    if (!imageSrc) {
      alert('Please upload or capture an image first.')
      return
    }

    try {
      setMode('analyzing')
      setResultAge(null)

      const response = await fetch('http://127.0.0.1:5000/predict-age', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: imageSrc }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Prediction failed')
      }

      if (typeof data.age === 'undefined' || data.age === null) {
        throw new Error('No age returned from server')
      }

      setResultAge(data.age)
      setMode('result')
    } catch (error) {
      console.error('Prediction error:', error)
      alert(error.message || 'Prediction failed. Please try again.')
      setMode('upload')
    }
  }

  const reset = () => {
    stopCamera()
    setImageSrc(null)
    setResultAge(null)
    setMode('idle')

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <section id="prediction" className="prediction-section">
      <div className="container">
        <div className="section-header text-center mb-12">
          <h2 className="section-title">Age Prediction Engine</h2>
          <p className="section-subtitle">Experience the power of our neural network.</p>
        </div>

        <div className="prediction-container glass-panel">
          {mode === 'idle' && (
            <div
              className={`upload-area ${dragActive ? 'drag-active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="upload-icons mb-6">
                <div className="icon-circle primary-glow">
                  <Upload size={32} />
                </div>
                <span className="text-secondary">- OR -</span>
                <div className="icon-circle secondary-glow">
                  <Camera size={32} />
                </div>
              </div>

              <h3 className="text-xl font-display mb-2">Drag & Drop face image here</h3>
              <p className="text-secondary mb-8">Supports JPG, PNG, WebP (Max 5MB)</p>

              <div className="action-buttons">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleChange}
                  className="hidden-input"
                  id="file-upload"
                />

                <label htmlFor="file-upload" className="btn btn-primary btn-md">
                  <Upload size={18} className="mr-2" /> Browse Files
                </label>

                <Button
                  variant="secondary"
                  onClick={startCamera}
                  icon={<Camera size={18} />}
                >
                  Open Camera
                </Button>
              </div>
            </div>
          )}

          {mode === 'camera' && (
            <div className="camera-view animate-fade-in">
              <div className="video-container border-glow-pulse">
                <video ref={videoRef} autoPlay playsInline className="webcam-video"></video>
                <div className="camera-overlay">
                  <div className="face-guide"></div>
                </div>
              </div>

              <div className="camera-controls mt-6 flex gap-4 justify-center">
                <Button
                  variant="secondary"
                  onClick={cancelCamera}
                  icon={<X size={18} />}
                >
                  Cancel
                </Button>

                <Button
                  variant="primary"
                  onClick={capturePhoto}
                  icon={<Camera size={18} />}
                >
                  Capture Photo
                </Button>
              </div>
            </div>
          )}

          {mode === 'upload' && imageSrc && (
            <div className="preview-view animate-fade-in">
              <div className="image-preview-container">
                <img src={imageSrc} alt="Face preview" className="preview-image" />
                <button
                  className="remove-image-btn"
                  onClick={reset}
                  aria-label="Remove image"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="preview-actions mt-8 text-center">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={predictAge}
                  icon={<Activity size={20} />}
                  className="predict-btn w-full"
                >
                  Analyze Age
                </Button>
              </div>
            </div>
          )}

          {mode === 'analyzing' && (
            <div className="analyzing-view animate-fade-in text-center py-12">
              <div className="scanner-container mb-8 mx-auto relative inline-block">
                <img src={imageSrc} alt="Analyzing face" className="analyzing-image" />
                <div className="scanner-beam"></div>
                <div className="scanning-grid-overlay"></div>
              </div>

              <h3 className="analyzing-text text-xl font-display text-gradient mb-2">
                Extracting Facial Features...
              </h3>
              <p className="text-secondary animate-pulse-fast">
                Running through deep neural network
              </p>
            </div>
          )}

          {mode === 'result' && (
            <div className="result-view animate-slide-up text-center py-8">
              <div className="success-icon mb-6">
                <CheckCircle2 size={48} className="text-primary drop-shadow-glow mx-auto" />
              </div>

              <div className="result-card p-8 rounded-2xl mb-8 border border-primary relative overflow-hidden">
                <div className="absolute inset-0 bg-primary opacity-5"></div>

                <h3 className="text-2xl font-display text-secondary mb-2 relative z-10">
                  Predicted Age
                </h3>

                <div className="age-number text-6xl font-display font-bold text-gradient relative z-10">
                  {resultAge}
                </div>

                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary blur-[60px] opacity-20 z-0"></div>
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-secondary blur-[60px] opacity-20 z-0"></div>
              </div>

              <Button
                variant="secondary"
                onClick={reset}
                icon={<RefreshCw size={18} />}
              >
                Analyze Another Face
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default PredictionSection