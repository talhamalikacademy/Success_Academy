import React, { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'Frontend Web Developer',
    review: 'Learnify completely transformed my career trajectory. The Frontend Development course was incredibly practical, and the real-world project modules helped me build a portfolio that got me hired in months.',
    initials: 'SJ',
    color: '#4FC3F7'
  },
  {
    id: 2,
    name: 'David Chen',
    role: 'Creative Designer',
    review: 'The AI Content Creation and Graphic Design tracks are state of the art. I went from knowing basic concepts to integrating advanced prompt engineering and generative layouts into my professional design workflow.',
    initials: 'DC',
    color: '#BFE9FF'
  },
  {
    id: 3,
    name: 'Marcus Brodin',
    role: 'Full-Stack Engineer',
    review: 'Most online platforms feel like reading documentation. Learnify stands out with its premium aesthetic and structured project-based curriculum. The MERN Stack course is exceptionally well designed.',
    initials: 'MB',
    color: '#0086c3'
  }
];

export default function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5500); // Rotate every 5.5 seconds
    return () => clearInterval(interval);
  }, []);

  const handleDotClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className="testimonial-slider-container">
      <div className="testimonial-track">
        <div className="quote-icon">
          <svg fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
        </div>
        
        {testimonials.map((t, idx) => {
          let position = 'next';
          if (idx === activeIndex) position = 'active';
          else if (idx === (activeIndex - 1 + testimonials.length) % testimonials.length) position = 'prev';

          return (
            <div 
              key={t.id} 
              className={`testimonial-card glass-card ${position}`}
            >
              <p className="testimonial-review">"{t.review}"</p>
              
              <div className="testimonial-profile">
                <div 
                  className="student-img" 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    background: `radial-gradient(circle, rgba(7, 27, 52, 0.9) 0%, rgba(11, 37, 69, 0.95) 100%)`,
                    color: t.color,
                    fontWeight: '600',
                    fontSize: '1.2rem',
                    boxShadow: `0 0 15px rgba(79, 195, 247, 0.15)`
                  }}
                >
                  {t.initials}
                </div>
                <div className="student-info">
                  <h4 className="student-name">{t.name}</h4>
                  <span className="student-course">{t.role}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="slider-dots">
        {testimonials.map((_, idx) => (
          <div 
            key={idx} 
            className={`dot ${idx === activeIndex ? 'active' : ''}`}
            onClick={() => handleDotClick(idx)}
          />
        ))}
      </div>
    </div>
  );
}
