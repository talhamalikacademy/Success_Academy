import React, { useRef, useEffect, useState } from 'react';

export const coursesData = [
  {
    id: 'google-workspace',
    title: 'Google Workspace Mastery',
    category: 'Productivity',
    image: '/images/google_workspace.png',
    summary: 'Master Sheets, Docs, Slides, and Drive to double your team\'s workflow efficiency and administrative capability.',
    lessons: 24,
    outcome: 'Automate reports, manage team spaces, and master advanced workplace workflows.'
  },
  {
    id: 'frontend-dev',
    title: 'Frontend Web Development',
    category: 'Development',
    image: '/images/frontend_dev.png',
    summary: 'Build responsive, modern websites using HTML5, CSS3, ES6+ JavaScript, and modern design layouts.',
    lessons: 42,
    outcome: 'Create pixel-perfect responsive layouts and highly interactive web applications.'
  },
  {
    id: 'mern-stack',
    title: 'MERN Stack Development',
    category: 'Full-Stack',
    image: '/images/mern_stack.png',
    summary: 'Master full-stack JavaScript development using MongoDB, Express, React, and Node.js.',
    lessons: 56,
    outcome: 'Design database schemas, secure API endpoints, and deploy real-time SPAs.'
  },
  {
    id: 'graphic-design',
    title: 'Creative Graphic Design',
    category: 'Design',
    image: '/images/graphic_design.png',
    summary: 'Learn typography, color theory, branding, and vector illustration techniques to build premium visuals.',
    lessons: 30,
    outcome: 'Create high-fidelity vector graphics, UI wireframes, and cohesive brand identities.'
  },
  {
    id: 'ai-content',
    title: 'AI Content Creation',
    category: 'AI & Media',
    image: '/images/ai_content.png',
    summary: 'Leverage advanced AI language and visual models to create professional copy, images, and video assets.',
    lessons: 18,
    outcome: 'Automate your design and copywriting workflows with cutting-edge prompt engineering.'
  },
  {
    id: 'ms-office',
    title: 'MS Office 365 Professional',
    category: 'Productivity',
    image: '/images/ms_office.png',
    summary: 'Excel in corporate workflows with advanced Excel formulas, PowerPoint decks, and Outlook features.',
    lessons: 28,
    outcome: 'Perform financial modeling, automate tasks, and present business pitches professionally.'
  },
  {
    id: 'computer-fundamentals',
    title: 'Fundamentals of Computer',
    category: 'Technology',
    image: '/images/computer_fundamentals.png',
    summary: 'Understand operating systems, hardware architecture, security practices, and network models from the ground up.',
    lessons: 15,
    outcome: 'Configure systems, run shell scripts, and diagnose hardware and network issues.'
  },
  {
    id: 'fundamentals-ai',
    title: 'Fundamentals of AI',
    category: 'AI & Science',
    image: '/images/fundamentals_ai.png',
    summary: 'Dive into machine learning, neural networks, supervised learning, and ethical AI deployment paradigms.',
    lessons: 20,
    outcome: 'Build basic predictive models, understand training datasets, and design neural graphs.'
  }
];

// Triplicating the list to enable infinite smooth sliding
const tripledCourses = [...coursesData, ...coursesData, ...coursesData];

export default function CourseCarousel({ onSelectCourse }) {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(8); // Start at index 8 (first item of original middle set)
  const [useTransition, setUseTransition] = useState(true);
  const [dimensions, setDimensions] = useState({ cardWidth: 360, gap: 56 });
  const [containerWidth, setContainerWidth] = useState(1200);
  const [isAnyHovered, setIsAnyHovered] = useState(false);
  const [paused, setPaused] = useState(false);

  // Measure card dimensions and container width for absolute centering
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
        const card = containerRef.current.querySelector('.course-card');
        if (card) {
          const style = window.getComputedStyle(containerRef.current.querySelector('.carousel-track'));
          const gap = parseInt(style.columnGap || style.gap || '56', 10);
          setDimensions({
            cardWidth: card.offsetWidth,
            gap: gap || 56
          });
        }
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    // Extra timeout to ensure parent layout has settled
    const timer = setTimeout(handleResize, 150);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  // Handle autoplay rotation (every 5 seconds)
  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [activeIndex, paused]);

  // Handle instant jump when reaching clone boundaries (invisible reset)
  useEffect(() => {
    if (activeIndex === 16) {
      const timer = setTimeout(() => {
        setUseTransition(false);
        setActiveIndex(8); // Reset to card index 8 (original middle first item)
      }, 800); // matches CSS transition time
      return () => clearTimeout(timer);
    }
    if (activeIndex === 7) {
      const timer = setTimeout(() => {
        setUseTransition(false);
        setActiveIndex(15); // Reset to card index 15 (original middle last item)
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [activeIndex]);

  const handleNext = () => {
    if (activeIndex >= 16) return; // Block input during boundary resets
    setUseTransition(true);
    setActiveIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (activeIndex <= 7) return;
    setUseTransition(true);
    setActiveIndex((prev) => prev - 1);
  };

  // Calculate translation offset to place activeIndex in exact center
  const translation = (containerWidth / 2) - (dimensions.cardWidth / 2) - (activeIndex * (dimensions.cardWidth + dimensions.gap));

  // Helper icons mapping
  const getCourseIcon = (id) => {
    switch (id) {
      case 'google-workspace':
      case 'ms-office':
        return (
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        );
      case 'frontend-dev':
        return (
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        );
      case 'mern-stack':
        return (
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.58 4 8 4s8-1.79 8-4M4 7c0-2.21 3.58-4 8-4s8 1.79 8 4m0 5c0 2.21-3.58 4-8 4s-8-1.79-8-4" />
          </svg>
        );
      case 'graphic-design':
        return (
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        );
      case 'ai-content':
        return (
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        );
      case 'computer-fundamentals':
        return (
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
          </svg>
        );
      case 'fundamentals-ai':
        return (
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 009 11V7a3 3 0 016 0v4c0 1.253.25 2.449.704 3.536m-3.44-2.04L15 21V19M4 9a5 5 0 0110 0v2a5 5 0 01-10 0V9z" />
          </svg>
        );
      default:
        return (
          <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        );
    }
  };

  const handleMouseEnterCard = (e, index) => {
    // Only pause and apply blur effects if they hover the center card
    if (index === activeIndex) {
      setPaused(true);
      setIsAnyHovered(true);
    }
  };

  const handleMouseLeaveCard = () => {
    setPaused(false);
    setIsAnyHovered(false);
  };

  return (
    <div 
      className={`carousel-viewport ${isAnyHovered ? 'any-hovered' : ''}`}
      ref={containerRef}
      style={{ position: 'relative' }}
    >
      {/* Navigation Arrows */}
      <button 
        className="carousel-arrow arrow-left" 
        onClick={handlePrev}
        aria-label="Previous Course"
        style={{
          position: 'absolute',
          left: '2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          background: 'rgba(11, 37, 69, 0.6)',
          border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(8px)',
          color: '#FFFFFF',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.background = '#4FC3F7';
          e.target.style.color = '#071B34';
          e.target.style.boxShadow = '0 0 15px rgba(79, 195, 247, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.target.style.background = 'rgba(11, 37, 69, 0.6)';
          e.target.style.color = '#FFFFFF';
          e.target.style.boxShadow = 'none';
        }}
      >
        <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ width: '22px', height: '22px' }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button 
        className="carousel-arrow arrow-right" 
        onClick={handleNext}
        aria-label="Next Course"
        style={{
          position: 'absolute',
          right: '2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          background: 'rgba(11, 37, 69, 0.6)',
          border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(8px)',
          color: '#FFFFFF',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.background = '#4FC3F7';
          e.target.style.color = '#071B34';
          e.target.style.boxShadow = '0 0 15px rgba(79, 195, 247, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.target.style.background = 'rgba(11, 37, 69, 0.6)';
          e.target.style.color = '#FFFFFF';
          e.target.style.boxShadow = 'none';
        }}
      >
        <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ width: '22px', height: '22px' }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div 
        className="carousel-track"
        style={{
          transform: `translateX(${translation}px)`,
          transition: useTransition ? 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)' : 'none'
        }}
      >
        {tripledCourses.map((course, idx) => {
          // Identify center, left-neighbor, and right-neighbor cards
          const isCenter = idx === activeIndex;
          const isPrev = idx === activeIndex - 1;
          const isNext = idx === activeIndex + 1;

          let cardClass = "course-card";
          if (isCenter) cardClass += " active";
          else if (isPrev) cardClass += " active-prev";
          else if (isNext) cardClass += " active-next";

          return (
            <div 
              key={`${course.id}-${idx}`}
              className={cardClass}
              onMouseEnter={(e) => handleMouseEnterCard(e, idx)}
              onMouseLeave={handleMouseLeaveCard}
            >
              <div className="course-thumb-container">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="course-thumb"
                  loading="lazy"
                />
                <div className="course-thumb-overlay" />
              </div>
              
              <div className="course-info">
                <div className="course-title-row">
                  <h3 className="course-title">{course.title}</h3>
                  <div className="course-card-icon">
                    {getCourseIcon(course.id)}
                  </div>
                </div>
                <p className="course-summary">{course.summary}</p>
                
                <div className="course-details-panel">
                  <div className="course-stats">
                    <div className="course-lessons">
                      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <span>{course.lessons} Lessons</span>
                    </div>
                    <span>Self-Paced</span>
                  </div>
                  <p className="course-outcome">
                    <strong>Outcome:</strong> {course.outcome}
                  </p>
                  <button onClick={() => onSelectCourse && onSelectCourse(course.id)} className="btn-primary course-card-btn">Enroll Now</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
