import { UploadCloud, Cpu, ScanFace } from 'lucide-react'
import './HowItWorks.css'

const Step = ({ number, icon, title, description }) => {
  return (
    <div className="step-card">
      <div className="step-number">{number}</div>
      <div className="step-icon-container">
        {icon}
      </div>
      <h3 className="step-title">{title}</h3>
      <p className="step-description">{description}</p>
    </div>
  )
}

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="hiw-section">
      <div className="container">
        
        <div className="section-header text-center mb-16">
          <h2 className="section-title">How It <span className="text-gradient">Works</span></h2>
          <p className="section-subtitle">Three simple steps to predict age from a face.</p>
        </div>

        <div className="steps-container">
          <div className="steps-connection-line"></div>
          
          <Step 
            number="01"
            icon={<UploadCloud size={32} className="text-primary" />}
            title="Upload Photo"
            description="Drag and drop a clear face image or use your device camera to snap a live photo."
          />
          
          <Step 
            number="02"
            icon={<ScanFace size={32} className="text-secondary" />}
            title="AI Extraction"
            description="Our neural network maps 128 facial landmarks and analyzes skin textures in milliseconds."
          />
          
          <Step 
            number="03"
            icon={<Cpu size={32} className="text-primary" />}
            title="Get Prediction"
            description="Receive a highly accurate predicted age without exposing any technical metrics."
          />
        </div>

      </div>
    </section>
  )
}

export default HowItWorks
