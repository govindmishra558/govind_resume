import React, { useState } from "react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');

  /* ══════════════════════════════════════
     VARIABLES
  ══════════════════════════════════════ */
  .gm-services {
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
  .gm-services {
    font-family: var(--font-body);
    background: linear-gradient(180deg, #0c1220 0%, #0f1728 100%);
    position: relative;
    padding: 100px 0;
    overflow: hidden;
  }

  /* ambient gradients */
  .gm-services::before,
  .gm-services::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    filter: blur(120px);
    pointer-events: none;
  }
  .gm-services::before {
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%);
    top: 10%; left: -200px;
  }
  .gm-services::after {
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%);
    bottom: 20%; right: -150px;
  }

  .gm-services .container { position: relative; z-index: 1; }

  /* ══════════════════════════════════════
     KEYFRAMES
  ══════════════════════════════════════ */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeLeft {
    from { opacity: 0; transform: translateX(30px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes drawLine {
    to { stroke-dashoffset: 0; }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.94); }
    to   { opacity: 1; transform: scale(1); }
  }

  /* ══════════════════════════════════════
     SECTION HEADER
  ══════════════════════════════════════ */
  .gm-services .section-header {
    text-align: center;
    margin-bottom: 70px;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.1s forwards;
  }

  .gm-services .section-label {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--clr-accent);
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 12px;
  }

  .gm-services .section-heading {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 2.8rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 16px;
    line-height: 1.2;
  }

  .gm-services .title-decoration {
    width: 140px;
    height: 20px;
    margin: 0 auto 20px;
  }
  .gm-services .title-decoration svg {
    width: 100%; height: 100%;
  }
  .gm-services .title-decoration path {
    stroke: var(--clr-accent);
    stroke-dasharray: 300;
    stroke-dashoffset: 300;
    animation: drawLine 1.2s ease-out 0.4s forwards;
  }

  .gm-services .section-subtitle {
    font-size: 1.05rem;
    font-weight: 300;
    color: var(--clr-text);
    max-width: 680px;
    margin: 0 auto 12px;
    line-height: 1.8;
  }

  .gm-services .section-lead {
    font-size: 0.95rem;
    color: var(--clr-text);
    max-width: 640px;
    margin: 0 auto;
    line-height: 1.7;
  }
  .gm-services .section-lead strong {
    color: var(--clr-accent);
    font-weight: 600;
  }

  /* ══════════════════════════════════════
     SERVICE CARDS
  ══════════════════════════════════════ */
  .gm-services .services-grid {
    margin-bottom: 100px;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.3s forwards;
  }

  .gm-services .service-card {
    background: rgba(17, 26, 46, 0.6);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--clr-border);
    border-radius: 18px;
    padding: 36px 28px;
    height: 100%;
    transition: transform 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease;
    opacity: 0;
    animation: scaleIn 0.6s cubic-bezier(.4,0,.2,1) forwards;
  }

  /* stagger delays */
  .gm-services .service-card:nth-child(1) { animation-delay: 0.1s; }
  .gm-services .service-card:nth-child(2) { animation-delay: 0.2s; }
  .gm-services .service-card:nth-child(3) { animation-delay: 0.3s; }
  .gm-services .service-card:nth-child(4) { animation-delay: 0.4s; }
  .gm-services .service-card:nth-child(5) { animation-delay: 0.5s; }

  .gm-services .service-card:hover {
    transform: translateY(-8px);
    border-color: var(--clr-accent);
    box-shadow: 0 16px 48px rgba(245,158,11,0.2);
  }

  .gm-services .service-icon {
    width: 64px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 14px;
    background: linear-gradient(135deg, var(--clr-accent), #f97316);
    color: #0c1220;
    font-size: 1.8rem;
    margin-bottom: 20px;
    box-shadow: 0 6px 24px rgba(245,158,11,0.3);
    transition: transform 0.3s ease;
  }

  .gm-services .service-card:hover .service-icon {
    transform: scale(1.08) rotate(5deg);
  }

  .gm-services .service-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 12px;
    line-height: 1.3;
  }

  .gm-services .service-desc {
    font-size: 0.92rem;
    color: var(--clr-text);
    line-height: 1.7;
    margin: 0;
  }

  /* ══════════════════════════════════════
     ABOUT COMPANY SECTION
  ══════════════════════════════════════ */
  .gm-services .about-company {
    background: rgba(17, 26, 46, 0.5);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid var(--clr-border);
    border-radius: 20px;
    padding: 50px 40px;
    margin-bottom: 100px;
    text-align: center;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.4s forwards;
  }

  .gm-services .about-company h3 {
    font-family: var(--font-display);
    font-size: clamp(1.6rem, 3vw, 2rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 20px;
  }

  .gm-services .about-company p {
    font-size: 1rem;
    color: var(--clr-text);
    line-height: 1.8;
    max-width: 800px;
    margin: 0 auto 16px;
  }

  .gm-services .about-company p strong {
    color: var(--clr-accent);
    font-weight: 600;
  }

  /* ══════════════════════════════════════
     WHY CHOOSE US
  ══════════════════════════════════════ */
  .gm-services .why-choose {
    margin-bottom: 100px;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.5s forwards;
  }

  .gm-services .why-heading {
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 3vw, 2.4rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    text-align: center;
    margin-bottom: 50px;
  }

  .gm-services .why-item {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 24px;
    background: rgba(17, 26, 46, 0.4);
    border: 1px solid var(--clr-border);
    border-radius: 14px;
    transition: all 0.3s ease;
  }

  .gm-services .why-item:hover {
    background: rgba(17, 26, 46, 0.6);
    border-color: var(--clr-accent);
    transform: translateX(6px);
  }

  .gm-services .why-icon {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    background: linear-gradient(135deg, var(--clr-accent), #f97316);
    color: #0c1220;
    font-size: 1.3rem;
    flex-shrink: 0;
  }

  .gm-services .why-content h4 {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--clr-text-hi);
    margin-bottom: 6px;
  }

  .gm-services .why-content p {
    font-size: 0.9rem;
    color: var(--clr-text);
    line-height: 1.6;
    margin: 0;
  }

  /* ══════════════════════════════════════
     FAQ ACCORDION
  ══════════════════════════════════════ */
  .gm-services .faq-section {
    margin-bottom: 80px;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.6s forwards;
  }

  .gm-services .faq-heading {
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 3vw, 2.4rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    text-align: center;
    margin-bottom: 50px;
  }

  .gm-services .faq-item {
    background: rgba(17, 26, 46, 0.5);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid var(--clr-border);
    border-radius: 14px;
    margin-bottom: 16px;
    overflow: hidden;
    transition: border-color 0.3s ease;
  }

  .gm-services .faq-item.open {
    border-color: var(--clr-accent);
  }

  .gm-services .faq-question {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 22px 26px;
    cursor: pointer;
    transition: background 0.3s ease;
    user-select: none;
  }

  .gm-services .faq-question:hover {
    background: rgba(245,158,11,0.06);
  }

  .gm-services .faq-question h4 {
    font-size: 1.05rem;
    font-weight: 600;
    color: var(--clr-text-hi);
    margin: 0;
    padding-right: 20px;
    line-height: 1.4;
  }

  .gm-services .faq-icon {
    font-size: 1.4rem;
    color: var(--clr-accent);
    transition: transform 0.3s ease;
    flex-shrink: 0;
  }

  .gm-services .faq-item.open .faq-icon {
    transform: rotate(45deg);
  }

  .gm-services .faq-answer {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.4s cubic-bezier(.4,0,.2,1), padding 0.4s ease;
    padding: 0 26px;
  }

  .gm-services .faq-item.open .faq-answer {
    max-height: 400px;
    padding: 0 26px 24px;
  }

  .gm-services .faq-answer p {
    font-size: 0.95rem;
    color: var(--clr-text);
    line-height: 1.7;
    margin: 0;
  }

  /* ══════════════════════════════════════
     CTA SECTION
  ══════════════════════════════════════ */
  .gm-services .cta-section {
    background: linear-gradient(135deg, rgba(245,158,11,0.1), rgba(99,102,241,0.08));
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid var(--clr-border);
    border-radius: 24px;
    padding: 60px 40px;
    text-align: center;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.7s forwards;
  }

  .gm-services .cta-heading {
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 18px;
    line-height: 1.25;
  }

  .gm-services .cta-text {
    font-size: 1.05rem;
    color: var(--clr-text);
    margin-bottom: 32px;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
  }

  .gm-services .cta-btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 16px 36px;
    border-radius: 12px;
    background: linear-gradient(135deg, var(--clr-accent), #f97316);
    color: #0c1220;
    font-family: var(--font-body);
    font-weight: 600;
    font-size: 1rem;
    text-decoration: none;
    letter-spacing: 0.3px;
    box-shadow: 0 6px 24px rgba(245,158,11,0.35);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border: none;
    cursor: pointer;
  }

  .gm-services .cta-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 36px rgba(245,158,11,0.45);
  }

  /* ══════════════════════════════════════
     RESPONSIVE
  ══════════════════════════════════════ */
  @media (max-width: 991.98px) {
    .gm-services { padding: 80px 0; }
    .gm-services .section-header { margin-bottom: 50px; }
    .gm-services .services-grid,
    .gm-services .about-company,
    .gm-services .why-choose,
    .gm-services .faq-section { margin-bottom: 70px; }
  }

  @media (max-width: 575.98px) {
    .gm-services { padding: 60px 0; }
    .gm-services .service-card { padding: 28px 22px; }
    .gm-services .about-company { padding: 36px 24px; }
    .gm-services .why-item { padding: 18px; }
    .gm-services .cta-section { padding: 44px 24px; }
  }
`;

/* ─────────────────────────────────────────────
   Services Data
   ───────────────────────────────────────────── */
const SERVICES = [
  {
    icon: "🌐",
    title: "Website Development",
    description: "Full-stack web applications built with modern technologies like React, Node.js, and MongoDB. Scalable, secure, and performance-optimized solutions for your business."
  },
  {
    icon: "🎨",
    title: "Website Design (UI/UX)",
    description: "Beautiful, intuitive user interfaces that engage your audience. Responsive designs that work flawlessly across all devices and screen sizes."
  },
  {
    icon: "📱",
    title: "App Design (Mobile UI)",
    description: "Stunning mobile app interfaces designed with user experience at the forefront. Clean, modern designs for iOS and Android platforms."
  },
  {
    icon: "⚛️",
    title: "Frontend Development",
    description: "Modern, interactive frontends using React.js and cutting-edge CSS frameworks. Lightning-fast load times and smooth user experiences."
  },
  {
    icon: "🛠️",
    title: "Website Maintenance & Support",
    description: "Ongoing support, updates, and bug fixes to keep your website running smoothly. Regular backups, security patches, and performance monitoring."
  }
];

const WHY_CHOOSE = [
  {
    icon: "✨",
    title: "Modern & Responsive Design",
    description: "Every website and app is built mobile-first, ensuring perfect display on any device from smartphones to desktops."
  },
  {
    icon: "💻",
    title: "Clean and Scalable Code",
    description: "Well-structured, documented code that's easy to maintain and scale as your business grows."
  },
  {
    icon: "🤝",
    title: "Client-Friendly Communication",
    description: "Regular updates, transparent processes, and clear communication throughout every project phase."
  },
  {
    icon: "💰",
    title: "Affordable for Startups & Small Businesses",
    description: "Competitive pricing tailored to help growing businesses establish their online presence without breaking the bank."
  }
];

const FAQS = [
  {
    question: "What services do you provide?",
    answer: "We specialize in website development, website design (UI/UX), mobile app design, frontend development using React.js, and ongoing website maintenance & support. Whether you need a brand new website, a redesign, or technical support, we've got you covered."
  },
  {
    question: "Do you design mobile apps too?",
    answer: "Yes! We design beautiful mobile app interfaces for both iOS and Android platforms. We can also develop cross-platform mobile apps using React Native to ensure your app works seamlessly on all devices."
  },
  {
    question: "Can you redesign my existing website?",
    answer: "Absolutely! We can completely redesign your existing website with modern UI/UX principles, improve performance, make it mobile-responsive, and add new features. We'll work with you to understand your vision and deliver a fresh, updated look."
  },
  {
    question: "How long does it take to build a website?",
    answer: "Project timelines vary based on complexity. A simple landing page can be completed in 1-2 weeks, while a full-featured web application might take 4-8 weeks. We'll provide a detailed timeline after understanding your specific requirements."
  },
  {
    question: "Do you provide support after project completion?",
    answer: "Yes! We offer ongoing maintenance and support packages to keep your website secure, updated, and running smoothly. This includes bug fixes, content updates, performance monitoring, and technical assistance whenever you need it."
  }
];

/* ─────────────────────────────────────────────
   Services Component
   ───────────────────────────────────────────── */
const Services = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <section id="services" className="gm-services">
        <div className="container">

          {/* ══════ SECTION HEADER ══════ */}
          <div className="section-header">
            <span className="section-label">Services</span>
            <h2 className="section-heading">Smart Digital Solutions for Growing Businesses</h2>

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
              Helping businesses grow online with modern websites and applications
              that are fast, responsive, and built to convert visitors into customers.
            </p>
            <p className="section-lead">
              Lead by <strong>Govind Mishra</strong>, Head of the company, we're a passionate team
              dedicated to delivering quality digital solutions.
            </p>
          </div>

          {/* ══════ SERVICE CARDS ══════ */}
          <div className="services-grid">
            <div className="row g-4">
              {SERVICES.map((service, index) => (
                <div key={index} className="col-lg-4 col-md-6">
                  <div className="service-card">
                    <div className="service-icon">{service.icon}</div>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ══════ ABOUT COMPANY ══════ */}
          <div className="about-company">
            <h3>About Govind Mishra Web Solutions</h3>
            <p>
              We're a small but growing tech company passionate about building websites and
              applications that make a real impact. Every project is an opportunity to create
              something exceptional.
            </p>
            <p>
              Under the leadership of <strong>Govind Mishra</strong>, Head of the company,
              we ensure every project receives meticulous attention to detail, from initial
              concept through launch and beyond.
            </p>
          </div>

          {/* ══════ WHY CHOOSE US ══════ */}
          <div className="why-choose">
            <h3 className="why-heading">Why Choose Us</h3>
            <div className="row g-4">
              {WHY_CHOOSE.map((item, index) => (
                <div key={index} className="col-lg-6">
                  <div className="why-item">
                    <div className="why-icon">{item.icon}</div>
                    <div className="why-content">
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ══════ FAQ SECTION ══════ */}
          <div className="faq-section">
            <h3 className="faq-heading">Frequently Asked Questions</h3>
            <div className="row justify-content-center">
              <div className="col-lg-10">
                {FAQS.map((faq, index) => (
                  <div
                    key={index}
                    className={`faq-item ${openFaq === index ? "open" : ""}`}
                  >
                    <div
                      className="faq-question"
                      onClick={() => toggleFaq(index)}
                    >
                      <h4>{faq.question}</h4>
                      <span className="faq-icon">+</span>
                    </div>
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ══════ CTA SECTION ══════ */}
          <div className="cta-section">
            <h2 className="cta-heading">Have an Idea? Let's Turn It Into Reality</h2>
            <p className="cta-text">
              Whether you're a startup launching your first product or an established business
              looking to upgrade your digital presence, we're here to help.
            </p>
            <a href="#contact" className="cta-btn">
              Contact Us
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
              </svg>
            </a>
          </div>

        </div>
      </section>
    </>
  );
};

export default Services;