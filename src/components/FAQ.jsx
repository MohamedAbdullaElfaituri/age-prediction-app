import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import './FAQ.css'

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`faq-item glass-panel ${isOpen ? 'active' : ''}`}>
      <button className="faq-question" onClick={onClick}>
        <span>{question}</span>
        <ChevronDown 
          className={`faq-icon ${isOpen ? 'rotate' : ''}`} 
          size={20} 
        />
      </button>
      <div 
        className="faq-answer-wrapper"
        style={{ height: isOpen ? 'auto' : '0px', opacity: isOpen ? 1 : 0 }}
      >
        <div className="faq-answer">
          {answer}
        </div>
      </div>
    </div>
  )
}

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: "How accurate is the age prediction?",
      answer: "Our neural network achieves a mean absolute error (MAE) of just 2.4 years on benchmark datasets. However, factors like lighting, makeup, facial hair, and image angle can influence individual results."
    },
    {
      question: "Are my photos saved on your servers?",
      answer: "No. We process images purely in memory for the duration of the inference step (usually < 1 second). Nothing is stored, logged, or used for future model training unless explicitly opted-in via an API agreement."
    },
    {
      question: "What image formats are supported?",
      answer: "You can upload standard image formats including JPEG, PNG, and WebP, with a maximum file size of 5MB. Live camera capture is also fully supported on most modern browsers."
    },
    {
      question: "Why do you only show the final age?",
      answer: "We aim for a clean, premium user experience. Technical metrics like confidence scores, bounding box coordinates, and probability distributions are omitted to keep the interface simple and elegant."
    }
  ]

  return (
    <section className="faq-section">
      <div className="container faq-container">
        <div className="faq-content">
          <h2 className="section-title">Frequently Asked <span className="text-gradient">Questions</span></h2>
          <p className="section-subtitle mb-8">
            Everything you need to know about our age prediction technology and data privacy.
          </p>
          
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <FAQItem 
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
