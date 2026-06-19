import React, { useState, useEffect } from 'react';

export default function Navbar({ isDark, toggleTheme, setView }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setView('landing');
    // Allow a small delay for page components to mount before scrolling
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 80);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      {/* Brand logo returns to landing top */}
      <a 
        href="#" 
        className="nav-brand" 
        onClick={(e) => { 
          e.preventDefault(); 
          setView('landing'); 
          window.scrollTo({ top: 0, behavior: 'smooth' }); 
        }}
      >
        Success<span>.</span>
      </a>
      
      <ul className="nav-links">
        <li><a href="#home" onClick={(e) => handleNavClick(e, 'home')}>Home</a></li>
        <li><a href="#about" onClick={(e) => handleNavClick(e, 'about')}>About</a></li>
        <li><a href="#courses" onClick={(e) => handleNavClick(e, 'courses')}>Courses</a></li>
        <li><a href="#features" onClick={(e) => handleNavClick(e, 'features')}>Features</a></li>
        {/* <li><a href="#testimonials" onClick={(e) => handleNavClick(e, 'testimonials')}>Testimonials</a></li> */}
        <li><a href="#certifications" onClick={(e) => handleNavClick(e, 'certifications')}>Certifications</a></li>
        <li><a href="#faq" onClick={(e) => handleNavClick(e, 'faq')}>FAQ</a></li>
        <li><a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a></li>
      </ul>

      <div className="nav-right-container">
        {/* Shared Theme Toggle Button */}
        <button 
          className="theme-toggle-btn" 
          onClick={toggleTheme} 
          aria-label="Toggle Theme"
        >
          {isDark ? (
            // Sun Icon
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
            </svg>
          ) : (
            // Moon Icon
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>

        <div className="nav-cta">
          <a 
            href="https://api.whatsapp.com/send?phone=923094163523"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ textDecoration: 'none' }}
          >
            Contact Now
          </a>
        </div>
      </div>
    </nav>
  );
}
