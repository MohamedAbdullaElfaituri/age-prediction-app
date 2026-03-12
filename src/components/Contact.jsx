import { Mail, MapPin, Send } from 'lucide-react'
import Button from './Button'
import './Contact.css'

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      {/* Decorative gradient */}
      <div className="contact-glow"></div>
      
      <div className="container contact-container">
        <div className="contact-info">
          <h2 className="section-title">Get in <span className="text-gradient">Touch</span></h2>
          <p className="section-subtitle mb-8">
            Interested in enterprise API access or have questions about our technology? Our team is ready to help.
          </p>
          
          <div className="info-cards">
            <div className="info-card glass-panel">
              <Mail className="text-primary mb-4" size={24} />
              <h4>Email Us</h4>
              <p className="text-secondary">hello@aetherage.ai</p>
              <p className="text-secondary">support@aetherage.ai</p>
            </div>
            
            <div className="info-card glass-panel">
              <MapPin className="text-secondary mb-4" size={24} />
              <h4>Headquarters</h4>
              <p className="text-secondary">AI Innovation Center</p>
              <p className="text-secondary">San Francisco, CA</p>
            </div>
          </div>
        </div>
        
        <div className="contact-form-wrapper glass-panel">
          <h3 className="form-title font-display text-2xl mb-6">Send a Message</h3>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group grid-2">
              <div className="input-group">
                <label>First Name</label>
                <input type="text" placeholder="John" className="form-input" />
              </div>
              <div className="input-group">
                <label>Last Name</label>
                <input type="text" placeholder="Doe" className="form-input" />
              </div>
            </div>
            
            <div className="form-group">
              <div className="input-group">
                <label>Email Address</label>
                <input type="email" placeholder="john@company.com" className="form-input" />
              </div>
            </div>
            
            <div className="form-group">
              <div className="input-group">
                <label>Message</label>
                <textarea rows="4" placeholder="How can we help you?" className="form-input"></textarea>
              </div>
            </div>
            
            <Button variant="primary" size="lg" className="w-full mt-4" icon={<Send size={18} />}>
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
