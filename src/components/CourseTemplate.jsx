import React, { useState, useEffect } from 'react';

export default function CourseTemplate({ courseData }) {
  const [activeModule, setActiveModule] = useState(
    courseData?.curriculumData && courseData.curriculumData.length > 0 
      ? courseData.curriculumData[0].id 
      : null
  );
  const [activeLessonIndex, setActiveLessonIndex] = useState(0); 
  const [isPlaying, setIsPlaying] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0); 
  const [faqIndex, setFaqIndex] = useState(0); 
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Auto scroll testimonials
  useEffect(() => {
    if (!courseData?.testimonials || courseData.testimonials.length === 0) return;
    const timer = setInterval(() => {
      setTestimonialIndex(prev => (prev + 1) % courseData.testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [courseData]);

  // Reset states when courseData changes (e.g. navigation)
  useEffect(() => {
    setActiveLessonIndex(0);
    setIsPlaying(false);
    setCarouselIndex(0);
    setFaqIndex(0);
    setTestimonialIndex(0);
    if (courseData?.curriculumData && courseData.curriculumData.length > 0) {
      setActiveModule(courseData.curriculumData[0].id);
    }
  }, [courseData]);

  if (!courseData) {
    return <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff' }}>Loading Course...</div>;
  }

  const {
    tag, title, subtitle, image, metrics, overview, included,
    previewLessons, curriculumData, carouselModules, instructor, outcomes, testimonials, faqData
  } = courseData;

  const handleLessonNext = () => {
    if (!previewLessons || previewLessons.length === 0) return;
    setActiveLessonIndex(prev => (prev + 1) % previewLessons.length);
    setIsPlaying(false);
  };

  const handleLessonPrev = () => {
    if (!previewLessons || previewLessons.length === 0) return;
    setActiveLessonIndex(prev => (prev - 1 + previewLessons.length) % previewLessons.length);
    setIsPlaying(false);
  };

  const handleModuleClick = (id) => {
    setActiveModule(activeModule === id ? null : id);
  };

  const handleFaqClick = (index) => {
    setFaqIndex(faqIndex === index ? null : index);
  };

  const handleCarouselNext = () => {
    if (!carouselModules || carouselModules.length === 0) return;
    setCarouselIndex(prev => (prev + 1) % carouselModules.length);
  };

  const handleCarouselPrev = () => {
    if (!carouselModules || carouselModules.length === 0) return;
    setCarouselIndex(prev => (prev - 1 + carouselModules.length) % carouselModules.length);
  };

  return (
    <div className="course-detail-view-container">
      {/* Hero Course Section */}
      <section className="hero-sec">
        <div className="container hero-grid course-hero-grid">
          <div className="hero-content">
            <span className="section-tag" style={{ display: 'inline-flex', alignSelf: 'flex-start' }}>
              {tag}
            </span>
            <h1 className="hero-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', fontSize: '4.5rem', fontWeight: '800' }}>
              {title}
              <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '280px', height: '24px', marginTop: '12px' }}>
                <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
              </svg>
            </h1>
            <p className="hero-subtext">
              {subtitle}
            </p>
            
            {/* Info Badges Grid */}
            <div className="course-metrics-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.2rem',
              margin: '2rem 0',
              maxWidth: '500px'
            }}>
              {/* Duration Card */}
              <div className="glass-card" style={{ padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Duration</span>
                <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-main)' }}>3 Months</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Comprehensive Track</span>
              </div>

              {/* Fee Card */}
              <div className="glass-card" style={{ padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Course Fee</span>
                <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  PKR 1,000
                  <span style={{ fontSize: '0.95rem', textDecoration: 'line-through', color: 'var(--text-secondary)', fontWeight: '400' }}>PKR 20,000</span>
                </span>
                <span style={{ fontSize: '0.8rem', color: '#4FC3F7', fontWeight: '600' }}>95% Off Special Discount</span>
              </div>
            </div>

            <div className="hero-actions">
              <a href="https://api.whatsapp.com/send?phone=923094163523" target="_blank" rel="noopener noreferrer" className="btn-primary">Contact Now</a>
              <a href="#video-preview" className="btn-secondary">Course Preview</a>
            </div>
          </div>

          <div className="course-hero-visual">
            <div className="hero-glow-orb" />
            
            <div className="course-hero-image-wrapper">
              <img 
                src={image} 
                alt={`${title} Thumbnail`} 
                className="course-hero-img" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course Overview Section */}
      <section className="about-sec premium-section-box" style={{ borderTop: '1px solid var(--glass-border)' }}>
        <div className="container about-grid">
          <div className="about-content">
            <span className="section-tag" style={{ marginBottom: '1rem' }}>Overview</span>
            <h2 className="about-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', marginBottom: '2rem', fontSize: '3.6rem', fontWeight: '800' }}>
              About This Course
              <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '220px', height: '18px', marginTop: '8px' }}>
                <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
              </svg>
            </h2>
            {overview.map((paragraph, idx) => (
              <p key={idx} className="about-text" style={{ fontSize: '1rem', lineHeight: '1.7', border: 'none', paddingLeft: 0, marginBottom: idx === overview.length - 1 ? '2rem' : '1rem', color: idx === 0 ? 'var(--text-main)' : 'var(--text-secondary)' }}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="glass-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <h3 style={{ fontSize: '1.3rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>What's Included:</h3>
            {included.map((item, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--text-main)' }}>
                <div style={{
                  color: 'var(--accent)',
                  background: 'rgba(var(--accent-rgb), 0.1)',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  fontWeight: '700',
                  flexShrink: 0
                }}>✓</div>
                <span style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="curriculum-sec premium-section-box" style={{ background: 'transparent', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div className="section-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '3rem' }}>
            <span className="section-tag">Syllabus</span>
            <h2 className="section-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', marginBottom: '0.6rem', fontSize: '3.6rem', fontWeight: '800' }}>
              Course Curriculum
              <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '220px', height: '18px', marginTop: '8px' }}>
                <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
              </svg>
            </h2>
            <p className="section-subtitle" style={{ textAlign: 'center' }}>
              Expand each module to view the sequence of videos, lessons, and project milestones.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '850px', margin: '0 auto' }}>
            {curriculumData.map((mod) => {
              const isOpen = activeModule === mod.id;
              return (
                <div key={mod.id} className="glass-card" style={{ overflow: 'hidden' }}>
                  {/* Accordion Trigger */}
                  <div 
                    onClick={() => handleModuleClick(mod.id)}
                    style={{
                      padding: '1.8rem 2.2rem',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: isOpen ? 'rgba(var(--accent-rgb), 0.03)' : 'transparent',
                      transition: 'background 0.3s ease'
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: '600', display: 'block', marginBottom: '0.2rem' }}>
                        {mod.number}
                      </span>
                      <h3 style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>{mod.title}</h3>
                    </div>
                    <div style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease',
                      color: 'var(--accent)'
                    }}>
                      <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ width: '20px', height: '20px' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {/* Accordion Content */}
                  <div style={{
                    maxHeight: isOpen ? '600px' : '0px',
                    opacity: isOpen ? 1 : 0,
                    overflow: 'hidden',
                    transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
                    borderTop: isOpen ? '1px solid var(--glass-border)' : 'none',
                    background: 'rgba(0,0,0,0.08)'
                  }}>
                    <div style={{ padding: '1.5rem 2.2rem' }}>
                      {mod.lessons.map((les, lidx) => (
                        <div 
                          key={lidx} 
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '1rem 0',
                            borderBottom: lidx < mod.lessons.length - 1 ? '1px solid rgba(255, 255, 255, 0.03)' : 'none'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            {/* Play Button Icon */}
                            <div style={{ color: les.completed ? '#4FC3F7' : 'var(--text-secondary)', opacity: 0.8 }}>
                              <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '16px', height: '16px' }}>
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                            <span style={{ fontSize: '0.95rem', color: 'var(--text-main)', fontWeight: '400' }}>
                              {les.name}
                            </span>
                          </div>
                          
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{les.duration}</span>
                            {/* Completion badge */}
                            <div style={{
                              width: '20px',
                              height: '20px',
                              borderRadius: '50%',
                              background: les.completed ? 'rgba(79, 195, 247, 0.15)' : 'rgba(255,255,255,0.03)',
                              border: `1px solid ${les.completed ? '#4FC3F7' : 'var(--glass-border)'}`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#4FC3F7',
                              fontSize: '0.7rem'
                            }}>
                              {les.completed && '✓'}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video Preview Section */}
      <section id="video-preview" className="premium-section-box" style={{ background: 'transparent' }}>
        <div className="container">
          <div className="section-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '3rem' }}>
            <span className="section-tag">Preview Lecture</span>
            <h2 className="section-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', marginBottom: '0.6rem', fontSize: '3.6rem', fontWeight: '800' }}>
              Video Preview
              <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '220px', height: '18px', marginTop: '8px' }}>
                <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
              </svg>
            </h2>
            <p className="section-subtitle" style={{ textAlign: 'center' }}>
              Try a sample session to feel the curriculum style. Click play to run the mock visual player.
            </p>
          </div>

          <div style={{ maxWidth: '850px', margin: '0 auto' }}>
            {/* Premium Video Player Container */}
            <div className="glass-card" style={{
              position: 'relative',
              borderRadius: '24px',
              height: '460px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              boxShadow: 'var(--shadow-glow-active)',
              background: '#040B15'
            }}>
              {/* Overlay graphics */}
              <div style={{
                position: 'absolute',
                top: 0, right: 0, bottom: 0, left: 0,
                background: 'linear-gradient(rgba(0,0,0,0.4) 0%, transparent 80%, rgba(0,0,0,0.8) 100%)',
                zIndex: 1
              }} />

              {/* Big Center Play/Pause button */}
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                style={{
                  width: '85px',
                  height: '85px',
                  borderRadius: '50%',
                  background: 'var(--grad-primary)',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  zIndex: 2,
                  boxShadow: '0 0 30px rgba(79, 195, 247, 0.4)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              >
                {isPlaying ? (
                  // Pause Icon
                  <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '30px', height: '30px' }}>
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                ) : (
                  // Play Icon
                  <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '32px', height: '32px', marginLeft: '5px' }}>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              {/* Playing Mock Animation */}
              {isPlaying && (
                <div style={{
                  position: 'absolute',
                  color: 'var(--accent)',
                  fontSize: '0.85rem',
                  bottom: '5rem',
                  zIndex: 2,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  animation: 'float 3s ease-in-out infinite'
                }}>
                  Streaming Preview Lesson...
                </div>
              )}

              {/* Video Player Bottom Controls bar */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '1.5rem 2rem',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.8rem'
              }}>
                {/* Progress bar */}
                <div style={{
                  width: '100%',
                  height: '4px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '10px',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: isPlaying ? '45%' : '15%',
                    height: '100%',
                    background: 'var(--accent)',
                    borderRadius: '10px',
                    transition: 'width 2s ease'
                  }} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {/* Current Lesson Title */}
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: '600', display: 'block', textTransform: 'uppercase' }}>
                      NOW PLAYING
                    </span>
                    <span style={{ fontSize: '1rem', color: '#FFFFFF', fontWeight: '500' }}>
                      {previewLessons && previewLessons.length > 0 ? previewLessons[activeLessonIndex].title : 'Loading...'}
                    </span>
                  </div>

                  {/* Navigation Button Controls */}
                  <div style={{ display: 'flex', gap: '0.8rem' }}>
                    <button 
                      onClick={handleLessonPrev}
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '8px',
                        padding: '0.5rem',
                        color: '#FFFFFF',
                        cursor: 'pointer'
                      }}
                    >
                      Prev
                    </button>
                    <button 
                      onClick={handleLessonNext}
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '8px',
                        padding: '0.5rem',
                        color: '#FFFFFF',
                        cursor: 'pointer'
                      }}
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Module Carousel Section */}
      <section className="courses-sec premium-section-box" style={{ borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div className="section-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '3rem' }}>
            <span className="section-tag">Highlights</span>
            <h2 className="section-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', marginBottom: '0.6rem', fontSize: '3.6rem', fontWeight: '800' }}>
              Course Modules Focus
              <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '220px', height: '18px', marginTop: '8px' }}>
                <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
              </svg>
            </h2>
            <p className="section-subtitle" style={{ textAlign: 'center' }}>
              Take a cinematic glance at each syllabus module segment. Swipe or select module indices.
            </p>
          </div>

          {/* Module Carousel Slider */}
          <div style={{ position: 'relative', maxWidth: '850px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <button 
              onClick={handleCarouselPrev}
              style={{
                width: '45px', height: '45px', borderRadius: '50%',
                background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
                color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >
              ←
            </button>

            <div style={{ flexGrow: 1, display: 'flex', justifyContent: 'center', minHeight: '220px', position: 'relative', overflow: 'hidden' }}>
              {carouselModules.map((m, idx) => {
                const isActive = idx === carouselIndex;
                const isLeft = idx === (carouselIndex - 1 + carouselModules.length) % carouselModules.length;
                const isRight = idx === (carouselIndex + 1) % carouselModules.length;

                let positionClass = 'none';
                let scaleVal = 'scale(0.85)';
                let opacityVal = '0.35';
                let filterVal = 'blur(4px)';

                if (isActive) {
                  positionClass = 'center';
                  scaleVal = 'scale(1)';
                  opacityVal = '1';
                  filterVal = 'blur(0px)';
                } else if (isLeft || isRight) {
                  positionClass = isLeft ? 'left' : 'right';
                  scaleVal = 'scale(0.9)';
                  opacityVal = '0.6';
                  filterVal = 'blur(2px)';
                }

                if (positionClass === 'none') return null;

                return (
                  <div 
                    key={m.id}
                    className="glass-card"
                    style={{
                      position: 'absolute',
                      width: '320px',
                      padding: '2rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.8rem',
                      opacity: opacityVal,
                      transform: `${scaleVal} translateX(${positionClass === 'left' ? '-240px' : positionClass === 'right' ? '240px' : '0px'})`,
                      filter: filterVal,
                      transition: 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
                      zIndex: isActive ? 3 : 1
                    }}
                  >
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: '600' }}>{m.num}</span>
                    <h4 style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>{m.title}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{m.desc}</p>
                  </div>
                );
              })}
            </div>

            <button 
              onClick={handleCarouselNext}
              style={{
                width: '45px', height: '45px', borderRadius: '50%',
                background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
                color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >
              →
            </button>
          </div>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="about-sec premium-section-box">
        <div className="container about-grid">
          {/* Left Avatar profile */}
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{
              width: '100%',
              maxWidth: '300px',
              height: '300px',
              borderRadius: '24px',
              background: 'radial-gradient(circle, rgba(79, 195, 247, 0.15) 0%, rgba(7, 27, 52, 0.4) 100%)',
              border: '1px solid var(--glass-border)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1.5rem',
              color: 'var(--accent)',
              fontSize: '4.5rem',
              fontWeight: '700'
            }}>
              {instructor.initials}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '15px', background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }}>
                  Expert
                </span>
                <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '15px', background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }}>
                  Creator
                </span>
              </div>
            </div>
          </div>

          {/* Right bio */}
          <div className="about-content">
            <span className="section-tag" style={{ marginBottom: '1rem' }}>Your Mentor</span>
            <h2 className="about-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', marginBottom: '2rem', fontSize: '3.6rem', fontWeight: '800' }}>
              Meet Your Instructor
              <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '220px', height: '18px', marginTop: '8px' }}>
                <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
              </svg>
            </h2>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>{instructor.name}</h3>
            <span style={{ color: 'var(--accent)', display: 'block', fontSize: '0.9rem', marginBottom: '1.5rem', fontWeight: '500' }}>
              {instructor.role}
            </span>
            <p className="about-text" style={{ border: 'none', paddingLeft: 0, fontSize: '0.95rem', lineHeight: '1.7' }}>
              {instructor.bio}
            </p>
            
            {/* Small dynamic badges */}
            <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1.5rem' }}>
              {instructor.tags.map((tag, idx) => (
                <span key={idx} className="glass-card" style={{ padding: '0.4rem 1.2rem', borderRadius: '30px', fontSize: '0.8rem', color: 'var(--accent)', borderColor: 'rgba(79, 195, 247, 0.2)' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What You Will Gain Section */}
      <section className="features-sec premium-section-box" style={{ background: 'transparent', borderTop: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div className="section-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '3rem' }}>
            <span className="section-tag">Outcomes</span>
            <h2 className="section-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', marginBottom: '0.6rem', fontSize: '3.6rem', fontWeight: '800' }}>
              What You Will Gain
              <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '220px', height: '18px', marginTop: '8px' }}>
                <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
              </svg>
            </h2>
            <p className="section-subtitle" style={{ textAlign: 'center' }}>
              Acquire measurable engineering skills built around real products.
            </p>
          </div>

          <div className="features-grid">
            {outcomes.map((f, idx) => (
              <div key={idx} className="feature-card glass-card">
                <div className="feature-icon-wrapper">
                  <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>0{idx + 1}</span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Testimonials Section */}
      {testimonials && testimonials.length > 0 && (
        <section className="testimonials-sec premium-section-box" style={{ borderBottom: '1px solid var(--glass-border)' }}>
          <div className="section-header container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '3rem' }}>
            <span className="section-tag">Reviews</span>
            <h2 className="section-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', marginBottom: '0.6rem', fontSize: '3.6rem', fontWeight: '800' }}>
              Student Testimonials
              <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '220px', height: '18px', marginTop: '8px' }}>
                <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
              </svg>
            </h2>
            <p className="section-subtitle" style={{ textAlign: 'center' }}>
              Read comments from students who took our tracks.
            </p>
          </div>

          <div className="testimonial-slider-container">
            <div className="testimonial-track">
              {testimonials.map((t, idx) => {
                let pos = 'next';
                if (idx === testimonialIndex) pos = 'active';
                else if (idx === (testimonialIndex - 1 + testimonials.length) % testimonials.length) pos = 'prev';

                return (
                  <div key={t.id} className={`testimonial-card glass-card ${pos}`}>
                    <p className="testimonial-review">"{t.review}"</p>
                    <div className="testimonial-profile">
                      <div 
                        className="student-img" 
                        style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          background: 'rgba(7,27,52,0.6)',
                          color: t.color,
                          fontWeight: '600',
                          fontSize: '1.2rem'
                        }}
                      >
                        {t.initials}
                      </div>
                      <div className="student-info">
                        <h4 className="student-name">{t.name}</h4>
                        <span className="student-course">Verified Graduate</span>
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
                  className={`dot ${idx === testimonialIndex ? 'active' : ''}`}
                  onClick={() => setTestimonialIndex(idx)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section className="faq-sec premium-section-box" style={{ background: 'transparent', overflow: 'hidden', position: 'relative' }}>
        {/* Floating 3D ambient objects in background */}
        <div className="cert-bg-logos" style={{ opacity: 0.12 }}>
          <div className="float-logo-card float-1" style={{ top: '10%', left: '5%' }}>
            <svg fill="currentColor" viewBox="0 0 24 24" width="40" height="40">
              <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
            </svg>
          </div>
          <div className="float-logo-card float-2" style={{ bottom: '15%', left: '8%' }}>
            <svg fill="currentColor" viewBox="0 0 24 24" width="40" height="40">
              <path d="M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z" />
            </svg>
          </div>
          <div className="float-logo-card float-3" style={{ top: '15%', right: '6%' }}>
            <svg fill="currentColor" viewBox="0 0 24 24" width="40" height="40">
              <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5.89 12.55L1 9.87l4.89-2.67v5.35zm6.11 3.32l-4.89-2.67v-5.35L12 10.53l4.89-2.67v5.35l-4.89 2.67z" />
            </svg>
          </div>
          <div className="float-logo-card float-4" style={{ bottom: '10%', right: '8%' }}>
            <svg fill="currentColor" viewBox="0 0 24 24" width="40" height="40">
              <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7zm2.85 11.1L14 13.76V16h-4v-2.24l-.85-.6C7.74 12.19 7 10.65 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.65-.74 3.19-2.15 4.1z" />
            </svg>
          </div>
        </div>

        <div className="container" style={{ maxWidth: '1200px', position: 'relative', zIndex: 2 }}>
          <div className="section-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '4rem' }}>
            <span className="section-tag">Questions</span>
            <h2 className="section-title" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', marginBottom: '0.6rem', fontSize: '4.8rem', fontWeight: '800' }}>
              FAQ
              <svg className="wavy-underline-svg" viewBox="0 0 300 30" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '280px', height: '24px', marginTop: '12px' }}>
                <path d="M5,18 C25,18 40,6 60,6 C80,6 95,18 115,18 C135,18 150,6 170,6 C190,6 205,18 225,18 C245,18 260,6 280,6 C290,6 295,12 298,14" strokeWidth="5.5" strokeLinecap="round" />
              </svg>
            </h2>
            <p className="section-subtitle">
              Find quick answers regarding curriculum details and licenses.
            </p>
          </div>

          <div className="faq-list">
            {faqData.map((faq, idx) => {
              const isOpen = faqIndex === idx;
              return (
                <div key={idx} className={`faq-item glass-card ${isOpen ? 'active' : ''}`}>
                  <button className="faq-question" onClick={() => handleFaqClick(idx)}>
                    <span>{faq.question}</span>
                    <span className="faq-icon">{isOpen ? '−' : '+'}</span>
                  </button>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
