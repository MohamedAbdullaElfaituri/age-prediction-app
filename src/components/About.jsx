import { Zap, Shield, Cpu } from 'lucide-react'
import './About.css'

const FeatureCard = ({ icon, title, description, delay }) => {
  return (
    <div className="feature-card glass-panel" style={{ animationDelay: `${delay}s` }}>
      <div className="feature-icon-wrapper">
        {icon}
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
      
      {/* Decorative elements */}
      <div className="card-glow-bg"></div>
      <div className="card-border-highlight"></div>
    </div>
  )
}

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        
        <div className="section-header text-center mb-12">
          <div className="badge mb-4 mx-auto">
            <span className="badge-dot" style={{ background: 'var(--secondary)', boxShadow: '0 0 10px var(--secondary)' }}></span>
            Platform Overview
          </div>
          <h2 className="section-title">Why Choose <span className="text-gradient">AetherAge</span></h2>
          <p className="section-subtitle max-w-2xl mx-auto mt-4">
            Our platform leverages state-of-the-art deep learning models trained on millions of diverse faces to provide incredibly accurate age estimation instantly.
          </p>
        </div>

        <div className="features-grid">
          <FeatureCard 
            icon={<Zap size={28} className="text-primary drop-shadow-glow" />}
            title="Lightning Fast Prediction"
            description="Experience real-time inference with our optimized neural network designed for instant results directly in your browser."
            delay={0.1}
          />
          <FeatureCard 
            icon={<Cpu size={28} className="text-secondary drop-shadow-glow" />}
            title="Smart Vision AI"
            description="Powered by a specialized Convolutional Neural Network that analyzes micro-features and skin texture with unprecedented precision."
            delay={0.2}
          />
          <FeatureCard 
            icon={<Shield size={28} className="text-primary drop-shadow-glow" />}
            title="Privacy First"
            description="Your images are processed securely. We never store your photos or sell your data. Total privacy from upload to prediction."
            delay={0.3}
          />
        </div>

      </div>
    </section>
  )
}

export default About
