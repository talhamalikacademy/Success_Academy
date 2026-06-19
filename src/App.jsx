import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CourseCarousel, { coursesData } from './components/CourseCarousel';
import TestimonialSlider from './components/TestimonialSlider';
import CourseTemplate from './components/CourseTemplate';
import { coursesDetailData } from './data/coursesDetailData';

export default function App() {
  const [isDark, setIsDark] = useState(false); // Default to white (light) theme
  const [view, setView] = useState('landing'); // 'landing' or 'course-detail'
  const [courseId, setCourseId] = useState(null); // Selected course identifier
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(prev => prev === index ? null : index);
  };

  const faqData = [
    {
      question: "What is the learning model at Success?",
      answer: "We focus on project-based, hands-on learning. Every course is structured with real-world deliverables, zero fluff, and professional feedback to build a solid developer or portfolio."
    },
    {
      question: "Are the courses beginner-friendly?",
      answer: "Yes, all our foundational tracks (such as AI Fundamentals and Computer Fundamentals) are designed from scratch. We guide you step-by-step from base concepts to advanced deployment."
    },
    {
      question: "Do I get a certificate of completion?",
      answer: "Absolutely. Once you successfully complete all course milestones and project reviews, you'll receive a verified digital certificate of completion to showcase on LinkedIn and your resume."
    },
    {
      question: "Is there 1-on-1 mentorship available?",
      answer: "Yes, premium members get access to weekly office hours, 1-on-1 code reviews, and direct Slack support from industry instructors."
    },
    {
      question: "How long do I have access to the course materials?",
      answer: "You get lifetime access to all purchased course content, including future updates, checklists, and source code templates."
    }
  ];

  // Synchronize state with HTML root element classes
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark-theme');
      document.documentElement.classList.remove('light-theme');
    } else {
      document.documentElement.classList.add('light-theme');
      document.documentElement.classList.remove('dark-theme');
    }
  }, [isDark]);

  // Handle native URL routing synchronization via popstate
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/' || path === '/index.html' || path === '') {
        setView('landing');
        setCourseId(null);
      } else if (path.startsWith('/') && coursesDetailData[path.substring(1)]) {
        setView('course-detail');
        setCourseId(path.substring(1));
      } else {
        // Fallback for SPA routing index configurations
        setView('landing');
        setCourseId(null);
      }
    };

    // Initialize check
    handlePopState();

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  const handleSelectCourse = (selectedId) => {
    let path = '/';
    if (coursesDetailData[selectedId]) {
      path = `/${selectedId}`;
      setCourseId(selectedId);
    } else {
      // Default to frontend-dev if id is invalid
      path = '/frontend-dev';
      setCourseId('frontend-dev');
    }

    setView('course-detail');
    window.history.pushState({ courseId: selectedId }, '', path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    setView('landing');
    setCourseId(null);
    window.history.pushState({ view: 'landing' }, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Persistent shared Navbar */}
      <Navbar isDark={isDark} toggleTheme={toggleTheme} setView={handleNavigateHome} />

      {view === 'landing' ? (
        <>
          {/* Hero Section */}
          <section id="home" className="hero-sec">
            <div className="container hero-grid">
              <div className="hero-content">
                <h1 className="hero-title">
                  <span className="hero-title-line">Turn Passion</span>
                  <span className="hero-title-line flex-line">
                    <span className="into-letter">I</span>
                    <span className="into-letter">N</span>
                    <span className="into-letter">T</span>
                    <span className="into-letter">O</span>
                  </span>
                  <span className="hero-title-line">Profession.</span>
                </h1>
                <p className="hero-subtext">
                  Master modern digital skills through practical courses, real projects, and professional learning experiences.
                </p>
                <div className="hero-actions">
                  <button className="btn-primary"  onClick={() => { setView('all-courses'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Explore Courses</button>
                  <a href="#about" className="btn-secondary">Start Learning</a>
                </div>
              </div>
              
              <div className="hero-visual-container">
                <div className="hero-glow-orb" />
                
                {/* Framed Curved Image wrapper with blending silhouette */}
                <div className="hero-image-wrapper">
                  <img 
                    src="/images/TalhaMalik.png" 
                    alt="Talha Malik - Success Instructor" 
                    className="hero-main-img" 
                  />
                </div>
              </div>
            </div>
          </section>

          {/* About / Brand Section */}
          <section id="about" className="about-sec premium-section-box">
            {/* Decorative curved beauty lines in background */}
            <div className="bg-decorative-lines">
              <svg viewBox="0 0 1000 600" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <path d="M-100,200 C150,450 350,50 600,300 C800,500 750,150 1100,250" stroke="var(--accent)" strokeWidth="8" strokeLinecap="round" />
                <path d="M-50,350 C250,200 450,550 700,350 C850,200 900,450 1050,300" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
              </svg>
            </div>
            <div className="container about-grid">
              <div className="about-visual">
                <img 
                  src="/images/hero.png" 
                  alt="Premium Education Brand" 
                  className="about-img"
                />
                <div className="about-glass-panel">
                  <div className="about-panel-icon">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <div className="about-panel-text">
                    <h4>Next-Gen Platform</h4>
                    <p>Designed for professional skills growth.</p>
                  </div>
                </div>
              </div>
              
              <div className="about-content">
                <span className="section-tag" style={{ marginBottom: '1rem' }}>Brand Identity</span>
                <h2 className="about-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', marginBottom: '2rem' }}>
                  Modern Skills for the Digital World
                  <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
                  </svg>
                </h2>
                <div className="about-description-box" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <p className="about-text">
                    Success Academy is a modern learning platform dedicated to helping students and aspiring professionals develop practical digital skills for today's fast-changing world. Our goal is to bridge the gap between traditional education and real-world industry requirements through accessible, hands-on learning experiences.
                  </p>
                  <p className="about-text" style={{ borderLeft: '3px solid var(--accent)', paddingLeft: '1.2rem', fontStyle: 'italic', color: 'var(--text-main)', marginTop: '0.4rem' }}>
                    <strong>Our mission is simple:</strong> empower learners with knowledge, creativity, and practical experience that leads to meaningful success in the digital age.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Courses Section */}
          <section id="courses" className="courses-sec">
            <div className="section-header container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span className="section-tag">Showcase</span>
              <h2 className="section-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
                Explore Our Courses
                <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
                </svg>
              </h2>
              <p className="section-subtitle" style={{ marginTop: '1.5rem' }}>
                Hover over the center card to reveal syllabus details and outcomes. The showcase scrolls automatically.
              </p>
            </div>
            
            {/* Pass selection callback to carousel */}
            <CourseCarousel onSelectCourse={handleSelectCourse} />
          </section>

          {/* Features Section */}
          <section id="features" className="features-sec">
            <div className="container">
              <div className="section-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span className="section-tag">Advantages</span>
                <h2 className="section-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
                  Why Success?
                  <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
                  </svg>
                </h2>
                <p className="section-subtitle" style={{ marginTop: '1.5rem' }}>
                  We design structured learning pathways built around modern product development and SaaS models.
                </p>
              </div>

              <div className="features-grid">
                <div className="feature-card glass-card">
                  <div className="feature-icon-wrapper">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3>Practical Learning</h3>
                  <p>Learn by doing. Our interactive workspace gets you coding, designing, and building from day one.</p>
                </div>

                <div className="feature-card glass-card">
                  <div className="feature-icon-wrapper">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3>Real World Projects</h3>
                  <p>Graduate with a portfolio of high-end digital projects that prove your professional capabilities.</p>
                </div>

                <div className="feature-card glass-card">
                  <div className="feature-icon-wrapper">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3>Beginner Friendly</h3>
                  <p>Start from scratch. Our courses are structured with clear paths that support you step by step.</p>
                </div>

                <div className="feature-card glass-card">
                  <div className="feature-icon-wrapper">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3>Modern Digital Skills</h3>
                  <p>Stay ahead of the curve. Learn the latest software development, AI, design, and productivity frameworks.</p>
                </div>

                <div className="feature-card glass-card">
                  <div className="feature-icon-wrapper">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3>Expert Guidance</h3>
                  <p>Learn from industry professionals who provide mentorship and guide your educational journey.</p>
                </div>

                <div className="feature-card glass-card">
                  <div className="feature-icon-wrapper">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3>Career Focused</h3>
                  <p>Optimize your resume. We align our course deliverables with exactly what modern tech companies demand.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          {/* <section id="testimonials" className="testimonials-sec premium-section-box">
            Decorative curved beauty lines in background
            <div className="bg-decorative-lines">
              <svg viewBox="0 0 1000 600" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <path d="M-50,150 C200,350 150,550 500,400 C700,300 650,150 900,250 C1000,300 1050,450 1200,400" stroke="var(--accent)" strokeWidth="8" strokeLinecap="round" />
                <path d="M-100,400 C150,250 350,500 650,300 C850,150 900,400 1150,350" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
              </svg>
            </div>
            <div className="section-header container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span className="section-tag">Success Stories</span>
              <h2 className="section-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
                Loved by Learners
                <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
                </svg>
              </h2>
              <p className="section-subtitle" style={{ marginTop: '1.5rem' }}>
                See how professionals around the globe leverage Success to boost their technical workflows.
              </p>
            </div>
            
            <TestimonialSlider />
          </section> */}

          {/* Certifications Section */}
          <section id="certifications" className="certifications-sec premium-section-box">
            {/* 3D Floating Logos in Background */}
            <div className="floating-logos-bg">
              <div className="float-logo-card float-1">
                <svg viewBox="0 0 24 24" width="45" height="45" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.17-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              <div className="float-logo-card float-2">
                <svg viewBox="0 0 23 23" width="45" height="45" xmlns="http://www.w3.org/2000/svg">
                  <rect x="0" y="0" width="11" height="11" fill="#F25022"/>
                  <rect x="12" y="0" width="11" height="11" fill="#7FBA00"/>
                  <rect x="0" y="12" width="11" height="11" fill="#00A4EF"/>
                  <rect x="12" y="12" width="11" height="11" fill="#FFB900"/>
                </svg>
              </div>
              <div className="float-logo-card float-3">
                <svg viewBox="0 0 512 512" width="45" height="45" xmlns="http://www.w3.org/2000/svg">
                  <path d="M414.7,185.3c-24-24-57.1-37.3-91.3-37.3c-38.4,0-73.4,17.1-97.4,46.9c-24-29.8-59-46.9-97.4-46.9c-34.2,0-67.3,13.3-91.3,37.3C13.3,209.3,0,242.4,0,276.6s13.3,67.3,37.3,91.3c24,24,57.1,37.3,91.3,37.3c38.4,0,73.4-17.1,97.4-46.9c24,29.8,59,46.9,97.4,46.9c34.2,0,67.3-13.3,91.3-37.3c24-24,37.3-57.1,37.3-91.3S438.7,209.3,414.7,185.3z M128.6,373.1c-25.1,0-48.8-9.8-66.6-27.6c-17.8-17.8-27.6-41.5-27.6-66.6c0-25.1,9.8-48.8,27.6-66.6c17.8-17.8,41.5-27.6,66.6-27.6c31.1,0,59.3,14.6,76.5,39.4c-21.6,26.7-43.9,53.2-66.6,79.5c-3.1,3.6-3.1,9,0,12.6C153.2,338.4,141.2,373.1,128.6,373.1z M383.4,373.1c-12.6,0-24.6-34.7-10-56.9c3.1-3.6,3.1-9,0-12.6c-22.7-26.3-45-52.8-66.6-79.5c17.2-24.8,45.4-39.4,76.5-39.4c25.1,0,48.8,9.8,66.6,27.6c17.8,17.8,27.6,41.5,27.6,66.6c0,25.1-9.8,48.8-27.6,66.6C432.2,363.3,408.5,373.1,383.4,373.1z" fill="#0081FB"/>
                </svg>
              </div>
              <div className="float-logo-card float-4">
                <svg viewBox="0 0 1000 400" width="70" height="28" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M80,30h200v30H80V30z M80,80h200v30H80V80z M80,130h200v30H80V130z M80,180h80v30H80V180z M200,180h80v30h-80V180z M80,230h80v30H80V230z M200,230h80v30h-80V230z M80,280h200v30H80V280z M80,330h200v30H80V330z" />
                  <path d="M360,30h240v30H360V30z M360,80h80v30h-80V80z M520,80h80v30h-80V80z M360,130h80v30h-80V130z M520,130h80v30h-80V130z M360,180h240v30H360V180z M360,230h80v30h-80V230z M520,230h80v30h-80V230z M360,280h80v30h-80V280z M520,280h80v30h-80V280z M360,330h240v30H360V330z" />
                  <path d="M680,30h80v30h-80V30z M880,30h80v30h-80V30z M680,80h140v30H680V80z M820,80h140v30H820V80z M680,130h80v30h-80V130z M800,130h80v30h-80V130z M880,130h80v30h-80V130z M680,180h80v30h-80V180z M800,180h80v30h-80V180z M880,180h80v30h-80V180z M680,230h80v30h-80V230z M880,230h80v30h-80V230z M680,280h80v30h-80V280z M880,280h80v30h-80V280z M680,330h80v30h-80V330z M880,330h80v30h-80V330z" />
                </svg>
              </div>
              <div className="float-logo-card float-5">
                <svg viewBox="0 0 320 80" width="90" height="22" xmlns="http://www.w3.org/2000/svg">
                  <text x="10" y="60" fill="currentColor" fontFamily="var(--font-main)" fontWeight="800" fontSize="48" letterSpacing="0.05em">UCDAVIS</text>
                </svg>
              </div>
            </div>

            <div className="container certifications-content">
              <div className="cert-header">
                <span className="section-tag">Verify Your Skills</span>
                <h2 className="section-title">Get Certification From</h2>
                <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
                </svg>
              </div>

              <div className="cert-grid">
                <div className="cert-partner-card glass-card">
                  <div className="partner-logo-wrapper">
                    <svg viewBox="0 0 24 24" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.17-4.53z" fill="#EA4335"/>
                    </svg>
                  </div>
                  <h3>Google</h3>
                  <p>Incorporate official Google Cloud and Android frameworks into your learning, preparing you directly for professional Google certifications.</p>
                </div>

                <div className="cert-partner-card glass-card">
                  <div className="partner-logo-wrapper">
                    <svg viewBox="0 0 23 23" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
                      <rect x="0" y="0" width="11" height="11" fill="#F25022"/>
                      <rect x="12" y="0" width="11" height="11" fill="#7FBA00"/>
                      <rect x="0" y="12" width="11" height="11" fill="#00A4EF"/>
                      <rect x="12" y="12" width="11" height="11" fill="#FFB900"/>
                    </svg>
                  </div>
                  <h3>Microsoft</h3>
                  <p>Prepare for Microsoft Azure and .NET developer credentials through hands-on SaaS deployment projects mapped to official exams.</p>
                </div>

                <div className="cert-partner-card glass-card">
                  <div className="partner-logo-wrapper">
                    <svg viewBox="0 0 512 512" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
                      <path d="M414.7,185.3c-24-24-57.1-37.3-91.3-37.3c-38.4,0-73.4,17.1-97.4,46.9c-24-29.8-59-46.9-97.4-46.9c-34.2,0-67.3,13.3-91.3,37.3C13.3,209.3,0,242.4,0,276.6s13.3,67.3,37.3,91.3c24,24,57.1,37.3,91.3,37.3c38.4,0,73.4-17.1,97.4-46.9c24,29.8,59,46.9,97.4,46.9c34.2,0,67.3-13.3,91.3-37.3c24-24,37.3-57.1,37.3-91.3S438.7,209.3,414.7,185.3z M128.6,373.1c-25.1,0-48.8-9.8-66.6-27.6c-17.8-17.8-27.6-41.5-27.6-66.6c0-25.1,9.8-48.8,27.6-66.6c17.8-17.8,41.5-27.6,66.6-27.6c31.1,0,59.3,14.6,76.5,39.4c-21.6,26.7-43.9,53.2-66.6,79.5c-3.1,3.6-3.1,9,0,12.6C153.2,338.4,141.2,373.1,128.6,373.1z M383.4,373.1c-12.6,0-24.6-34.7-10-56.9c3.1-3.6,3.1-9,0-12.6c-22.7-26.3-45-52.8-66.6-79.5c17.2-24.8,45.4-39.4,76.5-39.4c25.1,0,48.8,9.8,66.6,27.6c17.8,17.8,27.6,41.5,27.6,66.6c0,25.1-9.8,48.8-27.6,66.6C432.2,363.3,408.5,373.1,383.4,373.1z" fill="#0081FB"/>
                    </svg>
                  </div>
                  <h3>Meta</h3>
                  <p>Optimize your front-end capabilities for official Meta React and React Native developer certifications with our dedicated workshops.</p>
                </div>

                <div className="cert-partner-card glass-card">
                  <div className="partner-logo-wrapper">
                    <svg viewBox="0 0 1000 400" width="80" height="32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M80,30h200v30H80V30z M80,80h200v30H80V80z M80,130h200v30H80V130z M80,180h80v30H80V180z M200,180h80v30h-80V180z M80,230h80v30H80V230z M200,230h80v30h-80V230z M80,280h200v30H80V280z M80,330h200v30H80V330z" />
                      <path d="M360,30h240v30H360V30z M360,80h80v30h-80V80z M520,80h80v30h-80V80z M360,130h80v30h-80V130z M520,130h80v30h-80V130z M360,180h240v30H360V180z M360,230h80v30h-80V230z M520,230h80v30h-80V230z M360,280h80v30h-80V280z M520,280h80v30h-80V280z M360,330h240v30H360V330z" />
                      <path d="M680,30h80v30h-80V30z M880,30h80v30h-80V30z M680,80h140v30H680V80z M820,80h140v30H820V80z M680,130h80v30h-80V130z M800,130h80v30h-80V130z M880,130h80v30h-80V130z M680,180h80v30h-80V180z M800,180h80v30h-80V180z M880,180h80v30h-80V180z M680,230h80v30h-80V230z M880,230h80v30h-80V230z M680,280h80v30h-80V280z M880,280h80v30h-80V280z M680,330h80v30h-80V330z M880,330h80v30h-80V330z" />
                    </svg>
                  </div>
                  <h3>IBM</h3>
                  <p>Acquire credentials in AI Engineering and Full-Stack Development utilizing industry frameworks endorsed by IBM.</p>
                </div>

                <div className="cert-partner-card glass-card">
                  <div className="partner-logo-wrapper">
                    <svg viewBox="0 0 320 80" width="100" height="25" xmlns="http://www.w3.org/2000/svg">
                      <text x="10" y="60" fill="currentColor" fontFamily="var(--font-main)" fontWeight="800" fontSize="48" letterSpacing="0.05em">UCDAVIS</text>
                    </svg>
                  </div>
                  <h3>UC Davis</h3>
                  <p>Learn university-level academic frameworks in software development and database structures certified by UC Davis.</p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section id="faq" className="faq-sec">
            <div className="container" style={{ maxWidth: '1200px' }}>
              <div className="faq-header-wrapper" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '4rem' }}>
                <span className="section-tag">Got Questions?</span>
                <h2 className="section-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', marginBottom: '0.6rem', fontSize: '4.8rem', fontWeight: '800' }}>
                  FAQ
                  <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '280px', height: '24px', marginTop: '12px' }}>
                    <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
                  </svg>
                </h2>
              </div>

              <div className="faq-list">
                {faqData.map((item, index) => (
                  <div key={index} className={`faq-item glass-card ${activeFaq === index ? 'active' : ''}`}>
                    <button className="faq-question" onClick={() => toggleFaq(index)}>
                      <span>{item.question}</span>
                      <span className="faq-icon">{activeFaq === index ? '−' : '+'}</span>
                    </button>
                    <div className="faq-answer">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Final CTA Section */}
          <section id="contact" className="cta-sec">
            <div className="cta-content container">
              <h2 className="cta-title">Start Learning. Start Building.</h2>
              <p className="cta-subtext">
                Join Success today and transform your skills with modern digital education.
              </p>
              <button onClick={() => { setView('all-courses'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="btn-primary">Explore Courses</button>
            </div>
          </section>
        </>
      ) : view === 'all-courses' ? (
        <>
          {/* All Courses Grid Section */}
          <section className="all-courses-sec">
            <div className="container" style={{ maxWidth: '1200px', padding: '6rem 2rem' }}>
              <div className="all-courses-header-wrapper" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '5rem' }}>
                <span className="section-tag">Empower Yourself</span>
                <h2 className="section-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', marginBottom: '0.6rem', fontSize: '3.6rem', fontWeight: '800' }}>
                  All Professional Programs
                  <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '280px', height: '24px', marginTop: '12px' }}>
                    <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
                  </svg>
                </h2>
                <p style={{ textAlign: 'center', maxWidth: '600px', marginTop: '1.2rem', color: 'var(--text-secondary)' }}>
                  Explore our complete catalog of industry-grade learning tracks. Choose your domain, master the skills, and earn your verified credentials.
                </p>
              </div>

              <div className="all-courses-grid">
                {coursesData.map((course) => (
                  <div key={course.id} className="all-courses-card glass-card">
                    <div className="all-courses-thumb-container">
                      <img 
                        src={course.image} 
                        alt={course.title} 
                        className="all-courses-thumb"
                        loading="lazy"
                      />
                      <div className="all-courses-thumb-overlay" />
                      <div className="all-courses-category-badge">{course.category}</div>
                    </div>
                    
                    <div className="all-courses-info">
                      <div className="all-courses-title-row">
                        <h3 className="all-courses-title">
                          {course.title}
                          <svg className="wavy-underline-svg card-title-underline" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
                          </svg>
                        </h3>
                      </div>
                      
                      <p className="all-courses-summary">{course.summary}</p>
                      
                      <div className="all-courses-details-panel">
                        <div className="all-courses-stats">
                          <div className="all-courses-lessons">
                            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ width: '18px', height: '18px' }}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                            <span>{course.lessons} Lessons</span>
                          </div>
                          <span className="all-courses-format">Self-Paced</span>
                        </div>
                        
                        <p className="all-courses-outcome">
                          <strong>Outcome:</strong> {course.outcome}
                        </p>
                        
                        <button onClick={() => handleSelectCourse(course.id)} className="btn-primary all-courses-btn">Enroll Now</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : courseId && coursesDetailData[courseId] ? (
        <CourseTemplate courseData={coursesDetailData[courseId]} />
      ) : (
        <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Course not found</div>
      )}

      {/* Persistent shared Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          <div 
            className="footer-brand" 
            style={{ cursor: 'pointer' }} 
            onClick={handleNavigateHome}
          >
            Success<span>.</span>
          </div>
          
          <ul className="footer-links">
            <li><a href="#courses" onClick={(e) => { e.preventDefault(); handleNavigateHome(); setTimeout(() => { const el = document.getElementById('courses'); if(el) el.scrollIntoView({behavior:'smooth'}); }, 100); }}>Courses</a></li>
            <li><a href="#about" onClick={(e) => { e.preventDefault(); handleNavigateHome(); setTimeout(() => { const el = document.getElementById('about'); if(el) el.scrollIntoView({behavior:'smooth'}); }, 100); }}>About</a></li>
            <li><a href="#contact" onClick={(e) => { e.preventDefault(); handleNavigateHome(); setTimeout(() => { const el = document.getElementById('contact'); if(el) el.scrollIntoView({behavior:'smooth'}); }, 100); }}>Contact</a></li>
          </ul>

          <div className="footer-socials">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-icon" aria-label="GitHub">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon" aria-label="Twitter">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon" aria-label="LinkedIn">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>
        
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} Success Inc. All rights reserved. Future skills, built today.
        </div>
      </footer>
    </>
  );
}
