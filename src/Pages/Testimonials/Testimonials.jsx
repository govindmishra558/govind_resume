import React, { useState, useEffect } from "react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');

  /* ══════════════════════════════════════
     VARIABLES
  ══════════════════════════════════════ */
  .gm-testimonials {
    --clr-bg:       #0c1220;
    --clr-surface:  #111a2e;
    --clr-accent:   #f59e0b;
    --clr-accent2:  #fbbf24;
    --clr-text:     #cbd5e1;
    --clr-text-hi:  #f1f5f9;
    --clr-border:   rgba(245, 158, 11, 0.18);
    --font-display: 'Playfair Display', serif;
    --font-body:    'Outfit', sans-serif;
  }

  /* ══════════════════════════════════════
     SECTION ROOT
  ══════════════════════════════════════ */
  .gm-testimonials {
    font-family: var(--font-body);
    background: var(--clr-bg);
    position: relative;
    padding: 100px 0;
    overflow: hidden;
  }

  /* ambient gradient */
  .gm-testimonials::before {
    content: '';
    position: absolute;
    width: 600px; height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%);
    top: 50%; right: -200px;
    transform: translateY(-50%);
    filter: blur(120px);
    pointer-events: none;
  }

  .gm-testimonials .container { position: relative; z-index: 1; }

  /* ══════════════════════════════════════
     KEYFRAMES
  ══════════════════════════════════════ */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes drawLine {
    to { stroke-dashoffset: 0; }
  }
  @keyframes fadeSlide {
    from { opacity: 0; transform: translateX(40px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  /* ══════════════════════════════════════
     SECTION HEADER
  ══════════════════════════════════════ */
  .gm-testimonials .section-header {
    text-align: center;
    margin-bottom: 70px;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.1s forwards;
  }

  .gm-testimonials .section-label {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--clr-accent);
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 12px;
  }

  .gm-testimonials .section-heading {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 2.8rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 16px;
    line-height: 1.2;
  }

  .gm-testimonials .title-decoration {
    width: 140px;
    height: 20px;
    margin: 0 auto 20px;
  }
  .gm-testimonials .title-decoration svg {
    width: 100%; height: 100%;
  }
  .gm-testimonials .title-decoration path {
    stroke: var(--clr-accent);
    stroke-dasharray: 300;
    stroke-dashoffset: 300;
    animation: drawLine 1.2s ease-out 0.4s forwards;
  }

  .gm-testimonials .section-subtitle {
    font-size: 1rem;
    font-weight: 300;
    color: var(--clr-text);
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.7;
  }

  /* ══════════════════════════════════════
     CAROUSEL CONTAINER
  ══════════════════════════════════════ */
  .gm-testimonials .carousel-wrapper {
    position: relative;
    max-width: 1000px;
    margin: 0 auto;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.3s forwards;
  }

  .gm-testimonials .carousel-track {
    position: relative;
    overflow: hidden;
  }

  /* ══════════════════════════════════════
     TESTIMONIAL CARD
  ══════════════════════════════════════ */
  .gm-testimonials .testimonial-slide {
    min-width: 100%;
    opacity: 0;
    pointer-events: none;
    position: absolute;
    top: 0;
    left: 0;
    transition: opacity 0.6s ease, transform 0.6s ease;
  }

  .gm-testimonials .testimonial-slide.active {
    opacity: 1;
    pointer-events: auto;
    position: relative;
    animation: fadeSlide 0.7s cubic-bezier(.4,0,.2,1);
  }

  .gm-testimonials .testimonial-card {
    background: rgba(17, 26, 46, 0.6);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--clr-border);
    border-radius: 20px;
    padding: 44px 40px;
    position: relative;
  }

  /* large quote icon in background */
  .gm-testimonials .quote-icon {
    position: absolute;
    top: 30px;
    right: 40px;
    font-size: 5rem;
    color: rgba(245,158,11,0.08);
    font-family: Georgia, serif;
    line-height: 1;
    pointer-events: none;
  }

  /* star rating */
  .gm-testimonials .rating {
    display: flex;
    gap: 4px;
    margin-bottom: 20px;
  }
  .gm-testimonials .star {
    color: var(--clr-accent);
    font-size: 1.1rem;
  }

  /* testimonial heading */
  .gm-testimonials .testimonial-heading {
    font-family: var(--font-display);
    font-size: clamp(1.4rem, 3vw, 1.9rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 20px;
    line-height: 1.3;
    position: relative;
    z-index: 1;
  }

  /* testimonial text */
  .gm-testimonials .testimonial-text {
    font-size: 1rem;
    font-weight: 300;
    color: var(--clr-text);
    line-height: 1.8;
    margin-bottom: 32px;
    position: relative;
    z-index: 1;
  }

  /* client profile */
  .gm-testimonials .client-profile {
    display: flex;
    align-items: center;
    gap: 16px;
    position: relative;
    z-index: 1;
  }

  .gm-testimonials .client-avatar {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid var(--clr-accent);
    box-shadow: 0 4px 16px rgba(245,158,11,0.25);
  }

  .gm-testimonials .client-info h4 {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--clr-text-hi);
    margin-bottom: 4px;
  }

  .gm-testimonials .client-info p {
    font-size: 0.88rem;
    color: var(--clr-accent);
    font-weight: 500;
    margin: 0;
  }

  /* featured image (desktop only) */
  .gm-testimonials .featured-image-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .gm-testimonials .featured-image {
    width: 100%;
    max-width: 300px;
    height: 360px;
    object-fit: cover;
    border-radius: 18px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.4);
    border: 2px solid var(--clr-border);
  }

  /* amber accent frame behind image */
  .gm-testimonials .image-frame {
    position: absolute;
    width: 100%;
    max-width: 300px;
    height: 360px;
    border: 2px solid var(--clr-accent);
    border-radius: 18px;
    top: 50%;
    left: 50%;
    transform: translate(calc(-50% + 16px), calc(-50% + 16px));
    opacity: 0.3;
    z-index: -1;
  }

  /* ══════════════════════════════════════
     NAVIGATION ARROWS
  ══════════════════════════════════════ */
  .gm-testimonials .carousel-nav {
    display: flex;
    justify-content: center;
    gap: 16px;
    margin-top: 40px;
  }

  .gm-testimonials .nav-btn {
    width: 50px;
    height: 50px;
    border: 1px solid var(--clr-border);
    background: rgba(17, 26, 46, 0.6);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-radius: 12px;
    color: var(--clr-text);
    font-size: 1.3rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
  }

  .gm-testimonials .nav-btn:hover {
    background: var(--clr-accent);
    border-color: var(--clr-accent);
    color: #0c1220;
    transform: scale(1.08);
  }

  .gm-testimonials .nav-btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
    transform: scale(1);
  }

  /* progress dots */
  .gm-testimonials .carousel-dots {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 24px;
  }

  .gm-testimonials .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: rgba(245,158,11,0.2);
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .gm-testimonials .dot.active {
    width: 28px;
    border-radius: 5px;
    background: var(--clr-accent);
  }

  /* ══════════════════════════════════════
     RESPONSIVE
  ══════════════════════════════════════ */
  @media (max-width: 991.98px) {
    .gm-testimonials { padding: 80px 0; }
    .gm-testimonials .section-header { margin-bottom: 50px; }
    .gm-testimonials .testimonial-card { padding: 36px 28px; }
    .gm-testimonials .featured-image-wrap { margin-top: 32px; }
    .gm-testimonials .featured-image { max-width: 240px; height: 300px; }
    .gm-testimonials .image-frame { max-width: 240px; height: 300px; }
  }

  @media (max-width: 575.98px) {
    .gm-testimonials { padding: 60px 0; }
    .gm-testimonials .testimonial-card { padding: 28px 20px; }
    .gm-testimonials .quote-icon { font-size: 3.5rem; top: 20px; right: 20px; }
    .gm-testimonials .featured-image { max-width: 200px; height: 260px; }
    .gm-testimonials .image-frame { max-width: 200px; height: 260px; }
  }
`;

/* ─────────────────────────────────────────────
   Testimonials Data
   ───────────────────────────────────────────── */
const TESTIMONIALS = [
  {
    id: 1,
    name: "Sandeep Basu",
    role: "CEO, Global Health Services",
    image: "assets/img/person/person-m-7.webp",
    rating: 5,
    title: "Outstanding Full-Stack Development",
    text: "Govind delivered an exceptional insurance platform that exceeded our expectations. His expertise in React, Node.js, and MongoDB resulted in a seamless user experience. The project was completed on time with meticulous attention to detail. Highly recommended for complex web applications.",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Marketing Director, FII India",
    image: "assets/img/person/person-f-8.webp",
    rating: 5,
    title: "Exceptional Frontend Skills",
    text: "Working with Govind was a pleasure. He transformed our vision into a beautiful, responsive website using React.js. His understanding of modern design principles and clean code practices made the entire process smooth. The website performs flawlessly across all devices.",
  },
  {
    id: 3,
    name: "Amit Patel",
    role: "Founder, SSCAC",
    image: "assets/img/person/person-m-9.webp",
    rating: 5,
    title: "Professional & Reliable Developer",
    text: "Govind's professionalism and technical skills are top-notch. He built our company website with excellent UI/UX and optimized performance. Communication was clear throughout the project, and he was always available to address our concerns. A true professional.",
  },
  {
    id: 4,
    name: "Sneha Gupta",
    role: "Product Manager",
    image: "assets/img/person/person-f-10.webp",
    rating: 5,
    title: "Excellent Mobile App Development",
    text: "Govind's React Native expertise brought our mobile app vision to life. The cross-platform app works seamlessly on both iOS and Android. His problem-solving skills and dedication to quality are impressive. We look forward to working with him on future projects.",
  },
];

/* ─────────────────────────────────────────────
   Testimonials Component
   ───────────────────────────────────────────── */
const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-rotate every 6 seconds
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const currentTestimonial = TESTIMONIALS[currentIndex];

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <section id="testimonials" className="gm-testimonials">
        <div className="container">

          {/* ══════ SECTION HEADER ══════ */}
          <div className="section-header">
            <span className="section-label">Testimonials</span>
            <h2 className="section-heading">What Clients Say</h2>

            <div className="title-decoration">
              <svg viewBox="0 0 200 20" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M 0,10 C 40,0 60,20 100,10 C 140,0 160,20 200,10"
                  fill="none"
                  strokeWidth="2"
                />
              </svg>
            </div>

            <p className="section-subtitle">
              Feedback from clients who trusted me to bring their digital projects to life.
            </p>
          </div>

          {/* ══════ CAROUSEL ══════ */}
          <div
            className="carousel-wrapper"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="carousel-track">
              {TESTIMONIALS.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`testimonial-slide ${
                    index === currentIndex ? "active" : ""
                  }`}
                >
                  <div className="testimonial-card">
                    {/* Large quote icon */}
                    <div className="quote-icon">"</div>

                    <div className="row align-items-center">
                      {/* LEFT — Content */}
                      <div className="col-lg-8">
                        
                        {/* Star Rating */}
                        <div className="rating">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <span key={i} className="star">★</span>
                          ))}
                        </div>

                        {/* Title */}
                        <h3 className="testimonial-heading">
                          {testimonial.title}
                        </h3>

                        {/* Testimonial Text */}
                        <p className="testimonial-text">{testimonial.text}</p>

                        Client Profile
                        <div className="client-profile">
                          <div className="client-info">
                            <h4>{testimonial.name}</h4>
                            <p>{testimonial.role}</p>
                          </div>
                        </div>
                      </div>                      
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="carousel-nav">
              <button
                className="nav-btn"
                onClick={goToPrevious}
                aria-label="Previous testimonial"
              >
                ‹
              </button>
              <button
                className="nav-btn"
                onClick={goToNext}
                aria-label="Next testimonial"
              >
                ›
              </button>
            </div>

            {/* Progress Dots */}
            <div className="carousel-dots">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentIndex ? "active" : ""}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Testimonials;