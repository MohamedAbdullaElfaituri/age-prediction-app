import { Upload, Camera } from 'lucide-react'
import Button from './Button'
import './Hero.css'

const Hero = ({ onUploadClick, onCameraClick }) => {
  return (
    <section id="home" className="hero">
      {/* Background decorations */}
      <div className="hero-bg-glow glow-1"></div>
      <div className="hero-bg-glow glow-2"></div>
      <div className="hero-grid"></div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="badge animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <span className="badge-dot"></span>
            Next-Gen Face Analysis
          </div>
          
          <h1 className="hero-title animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Discover Age Through <span className="text-gradient">AI Vision</span>
          </h1>
          
          <p className="hero-subtitle animate-slide-up" style={{ animationDelay: '0.3s' }}>
            Upload a face photo or use your camera to instantly predict age with our state-of-the-art neural network. Fast, secure, and entirely private.
          </p>
          
          <div className="hero-actions animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Button 
              variant="primary" 
              size="lg" 
              icon={<Upload size={20} />}
              onClick={onUploadClick}
            >
              Upload Image
            </Button>
            <Button 
              variant="secondary" 
              size="lg" 
              icon={<Camera size={20} />}
              onClick={onCameraClick}
            >
              Open Camera
            </Button>
          </div>
        </div>

        <div className="hero-visual animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="visual-core glass-panel border-glow-pulse">
            <div className="scanner-line"></div>
            <div className="face-wireframe">
              {/* Abstract face representation using CSS */}
              <div className="wireframe-box"></div>
              <div className="wireframe-points">
                <span></span><span></span><span></span><span></span>
              </div>
            </div>
            <div className="scanning-data">
              <div className="data-line w-70"></div>
              <div className="data-line w-40"></div>
              <div className="data-line w-90"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
