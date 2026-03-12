import { useEffect, useState } from 'react'
import { BrainCircuit } from 'lucide-react'
import Button from './Button'
import './Header.css'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-container">
        <a href="#" className="logo">
          <BrainCircuit className="logo-icon" size={28} />
          <span className="logo-text">Aether<span className="logo-accent">Age</span></span>
        </a>

        <nav className="nav-links">
          <a href="#home" className="nav-link">Home</a>
          <a href="#how-it-works" className="nav-link">How it Works</a>
          <a href="#about" className="nav-link">About Us</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        <div className="header-actions">
          <Button variant="primary" size="sm">Try Now</Button>
        </div>
      </div>
    </header>
  )
}

export default Header
