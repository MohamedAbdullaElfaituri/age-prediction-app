import { Star } from 'lucide-react'
import './Testimonials.css'

const TestimonialCard = ({ name, role, content, rating = 5 }) => {
  return (
    <div className="testimonial-card glass-panel">
      <div className="rating-stars">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={16} fill="var(--primary)" color="var(--primary)" />
        ))}
      </div>
      <p className="testimonial-content">"{content}"</p>
      <div className="testimonial-author">
        <div className="author-avatar placeholder-image"></div>
        <div className="author-info">
          <h4 className="author-name">{name}</h4>
          <span className="author-role">{role}</span>
        </div>
      </div>
    </div>
  )
}

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header text-center mb-16">
          <h2 className="section-title">Trusted by <span className="text-gradient">Innovators</span></h2>
          <p className="section-subtitle">See what our users are saying about the platform.</p>
        </div>

        <div className="testimonials-grid">
          <TestimonialCard 
            name="Alex Chen"
            role="Product Manager @ TechFlow"
            content="The accuracy is mind-blowing. We integrated the API into our onboarding flow to customize the user experience and saw engagement skyrocket. The UI provided here is a perfect example of what a premium AI product should look like."
          />
          <TestimonialCard 
            name="Sarah Jenkins"
            role="Lead Developer @ Nexa"
            content="Finally, a face analysis tool that respects privacy and doesn't look like a 90s medical dashboard. The inference speed is incredible, and the design language feels truly next-gen."
          />
          <TestimonialCard 
            name="Marcus V."
            role="Independent Researcher"
            content="I've tested dozens of age estimation models. AetherAge's implementation is not only highly accurate across diverse demographics, but the user experience of this interface is flawless."
          />
        </div>
      </div>
    </section>
  )
}

export default Testimonials
