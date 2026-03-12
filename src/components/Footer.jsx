import { BrainCircuit, Twitter, Github, Linkedin } from 'lucide-react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer glass-panel">
      <div className="container footer-container">
        <div className="footer-brand">
          <a href="#" className="logo">
            <BrainCircuit className="logo-icon" size={24} />
            <span className="logo-text" style={{fontSize: '1.25rem'}}>Aether<span className="logo-accent">Age</span></span>
          </a>
          <p className="footer-text">
            Advanced neural networks powering instant, private facial age estimation. Experience the future of computer vision.
          </p>
        </div>
        
        <div className="footer-links">
          <div className="link-group">
            <h4 className="group-title">Product</h4>
            <a href="#how-it-works">How it Works</a>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
          </div>
          
          <div className="link-group">
            <h4 className="group-title">Company</h4>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>

        <div className="footer-social">
          <h4 className="group-title">Connect</h4>
          <div className="social-icons">
            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
            <a href="#" aria-label="GitHub"><Github size={20} /></a>
            <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} AetherAge AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
