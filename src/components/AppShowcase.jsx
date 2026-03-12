import { Check } from 'lucide-react'
import Button from './Button'
import './AppShowcase.css'

const AppShowcase = () => {
  return (
    <section className="showcase-section">
      <div className="container showcase-container">
        
        <div className="showcase-content">
          <div className="badge mb-4">
            <span className="badge-dot" style={{ background: '#fff', boxShadow: 'none' }}></span>
            Premium Experience
          </div>
          <h2 className="showcase-title">Seamless Integration on Any Device</h2>
          <p className="showcase-description">
            Whether you're developing a mobile app, a web platform, or an enterprise solution, our API drops right in. The beautiful UI you see here is fully responsive and ready to connect to our deep learning core.
          </p>
          
          <ul className="showcase-features">
            <li>
              <Check className="text-primary" size={20} />
              <span>Cross-platform compatibility</span>
            </li>
            <li>
              <Check className="text-secondary" size={20} />
              <span>Low-latency inference architecture</span>
            </li>
            <li>
              <Check className="text-primary" size={20} />
              <span>Bank-level encryption for image transit</span>
            </li>
          </ul>
          
          <Button variant="primary" className="mt-8">View Documentation</Button>
        </div>

        <div className="showcase-visuals">
          <div className="app-mockup glass-panel">
            <div className="mockup-header">
              <div className="mockup-dots">
                <span></span><span></span><span></span>
              </div>
            </div>
            <div className="mockup-body">
              <div className="mockup-image placeholder-image">
                <div className="scan-overlay"></div>
              </div>
              <div className="mockup-result">
                <span>Predicted Age</span>
                <span className="text-gradient font-display text-3xl font-bold">27</span>
              </div>
            </div>
          </div>
          
          {/* Decorative floating elements */}
          <div className="floating-card card-1 glass-panel">
            <div className="flex align-center gap-3">
              <div className="status-dot online"></div>
              <span>API Status: Operational</span>
            </div>
          </div>
          
          <div className="floating-card card-2 glass-panel">
            <span>Accuracy Rate: 98.4%</span>
          </div>
        </div>

      </div>
    </section>
  )
}

export default AppShowcase
