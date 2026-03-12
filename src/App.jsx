import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import PredictionSection from './components/PredictionSection'
import About from './components/About'
import HowItWorks from './components/HowItWorks'
import AppShowcase from './components/AppShowcase'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [predictionMode, setPredictionMode] = useState('idle')

  const handleUploadClick = () => {
    document.getElementById('prediction').scrollIntoView({ behavior: 'smooth' })
    setPredictionMode('idle') // Can adjust to auto-open file dialog if needed
  }

  const handleCameraClick = () => {
    document.getElementById('prediction').scrollIntoView({ behavior: 'smooth' })
    setPredictionMode('idle') // Let the component handle actual camera initialization for permissions
  }

  return (
    <div className="app-container">
      <Header />
      
      <main>
        <Hero 
          onUploadClick={handleUploadClick} 
          onCameraClick={handleCameraClick} 
        />
        <PredictionSection externalMode={predictionMode} />
        <HowItWorks />
        <About />
        <AppShowcase />
        <Testimonials />
        <FAQ />
        
        {/* CTA Banner */}
        <section className="cta-banner" style={{ padding: '80px 0', textAlign: 'center', background: 'var(--gradient-dark)', position: 'relative', zIndex: 10 }}>
          <div className="container glass-panel" style={{ padding: '60px 40px', borderRadius: '24px', borderColor: 'rgba(0,240,255,0.2)' }}>
            <h2 className="font-display text-3xl mb-4 text-gradient">Ready to experience the future?</h2>
            <p className="text-secondary mb-8 max-w-2xl mx-auto">Join thousands of users experiencing the most accurate age prediction AI on the web.</p>
            <button className="btn btn-primary btn-lg font-bold w-full mx-auto" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} style={{ maxWidth: '250px' }}>Try It First</button>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
