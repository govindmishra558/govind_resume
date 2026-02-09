import React, { useState } from "react";

import insurance from "../../assets/image/insurance.png"
import fii from "../../assets/image/fii.png"
import SSCAC  from "../../assets/image/SSCAC.png"
import App from "../../assets/image/App.png"
import Testimonials from "../Testimonials/Testimonials";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');

  /* ══════════════════════════════════════
     VARIABLES
  ══════════════════════════════════════ */
  .gm-portfolio {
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
  .gm-portfolio {
    font-family: var(--font-body);
    background: linear-gradient(180deg, #0f1728 0%, #0c1220 100%);
    position: relative;
    padding: 100px 0;
    overflow: hidden;
  }

  /* ambient gradient blob */
  .gm-portfolio::before {
    content: '';
    position: absolute;
    width: 500px; height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%);
    bottom: 10%; left: -150px;
    filter: blur(100px);
    pointer-events: none;
  }

  .gm-portfolio .container { position: relative; z-index: 1; }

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
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.92); }
    to   { opacity: 1; transform: scale(1); }
  }

  /* ══════════════════════════════════════
     SECTION HEADER
  ══════════════════════════════════════ */
  .gm-portfolio .section-header {
    text-align: center;
    margin-bottom: 60px;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.1s forwards;
  }

  .gm-portfolio .section-label {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--clr-accent);
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 12px;
  }

  .gm-portfolio .section-heading {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 2.8rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 16px;
    line-height: 1.2;
  }

  .gm-portfolio .title-decoration {
    width: 140px;
    height: 20px;
    margin: 0 auto 20px;
  }
  .gm-portfolio .title-decoration svg {
    width: 100%; height: 100%;
  }
  .gm-portfolio .title-decoration path {
    stroke: var(--clr-accent);
    stroke-dasharray: 300;
    stroke-dashoffset: 300;
    animation: drawLine 1.2s ease-out 0.4s forwards;
  }

  .gm-portfolio .section-subtitle {
    font-size: 1rem;
    font-weight: 300;
    color: var(--clr-text);
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.7;
  }

  /* ══════════════════════════════════════
     FILTER TABS
  ══════════════════════════════════════ */
  .gm-portfolio .filter-wrapper {
    display: flex;
    justify-content: center;
    margin-bottom: 50px;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.2s forwards;
  }

  .gm-portfolio .filter-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
    background: rgba(17, 26, 46, 0.5);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid var(--clr-border);
    border-radius: 12px;
    padding: 8px;
  }

  .gm-portfolio .filter-btn {
    padding: 10px 24px;
    border: none;
    background: transparent;
    color: var(--clr-text);
    font-family: var(--font-body);
    font-size: 0.88rem;
    font-weight: 500;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    letter-spacing: 0.3px;
  }

  .gm-portfolio .filter-btn:hover {
    color: var(--clr-text-hi);
    background: rgba(245,158,11,0.08);
  }

  .gm-portfolio .filter-btn.active {
    background: linear-gradient(135deg, var(--clr-accent), #f97316);
    color: #0c1220;
    font-weight: 600;
    box-shadow: 0 4px 16px rgba(245,158,11,0.3);
  }

  /* ══════════════════════════════════════
     PORTFOLIO GRID
  ══════════════════════════════════════ */
  .gm-portfolio .portfolio-grid {
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.3s forwards;
  }

  /* portfolio card */
  .gm-portfolio .portfolio-card {
    background: rgba(17, 26, 46, 0.6);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--clr-border);
    border-radius: 16px;
    overflow: hidden;
    height: 100%;
    transition: transform 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease;
    opacity: 0;
    animation: scaleIn 0.6s cubic-bezier(.4,0,.2,1) forwards;
  }

  /* stagger animation delays */
  .gm-portfolio .portfolio-card:nth-child(1) { animation-delay: 0.1s; }
  .gm-portfolio .portfolio-card:nth-child(2) { animation-delay: 0.2s; }
  .gm-portfolio .portfolio-card:nth-child(3) { animation-delay: 0.3s; }
  .gm-portfolio .portfolio-card:nth-child(4) { animation-delay: 0.4s; }
  .gm-portfolio .portfolio-card:nth-child(5) { animation-delay: 0.5s; }
  .gm-portfolio .portfolio-card:nth-child(6) { animation-delay: 0.6s; }

  .gm-portfolio .portfolio-card:hover {
    transform: translateY(-8px);
    border-color: var(--clr-accent);
    box-shadow: 0 16px 48px rgba(245,158,11,0.2);
  }

  /* image container */
  .gm-portfolio .card-image-wrap {
    position: relative;
    overflow: hidden;
    aspect-ratio: 16 / 10;
    background: #0a0f1a;
  }

  .gm-portfolio .card-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  .gm-portfolio .portfolio-card:hover .card-image {
    transform: scale(1.08);
  }

  /* overlay on hover */
  .gm-portfolio .card-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(12,18,32,0) 0%, rgba(12,18,32,0.85) 100%);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding: 24px;
    opacity: 0;
    transition: opacity 0.4s ease;
  }

  .gm-portfolio .portfolio-card:hover .card-overlay {
    opacity: 1;
  }

  .gm-portfolio .overlay-actions {
    display: flex;
    gap: 12px;
  }

  .gm-portfolio .action-btn {
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    background: rgba(245,158,11,0.9);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    color: #0c1220;
    font-size: 1.1rem;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
    text-decoration: none;
  }

  .gm-portfolio .action-btn:hover {
    background: var(--clr-accent);
    transform: scale(1.1);
    box-shadow: 0 6px 20px rgba(245,158,11,0.4);
  }

  /* card content */
  .gm-portfolio .card-content {
    padding: 24px;
  }

  .gm-portfolio .card-category {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--clr-accent);
    text-transform: uppercase;
    letter-spacing: 1.4px;
    margin-bottom: 10px;
    padding: 4px 12px;
    background: rgba(245,158,11,0.1);
    border-radius: 6px;
  }

  .gm-portfolio .card-title {
    font-family: var(--font-display);
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 10px;
    line-height: 1.3;
  }

  .gm-portfolio .card-desc {
    font-size: 0.88rem;
    color: var(--clr-text);
    line-height: 1.6;
    margin-bottom: 14px;
  }

  .gm-portfolio .card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .gm-portfolio .tag {
    font-size: 0.72rem;
    font-weight: 500;
    color: var(--clr-text);
    background: rgba(245,158,11,0.08);
    border: 1px solid rgba(245,158,11,0.15);
    border-radius: 6px;
    padding: 4px 10px;
  }

  /* ══════════════════════════════════════
     MODAL LIGHTBOX
  ══════════════════════════════════════ */
  .gm-portfolio .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.92);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s ease;
  }

  .gm-portfolio .modal-backdrop.show {
    opacity: 1;
    pointer-events: auto;
  }

  .gm-portfolio .modal-content {
    max-width: 90vw;
    max-height: 85vh;
    position: relative;
    transform: scale(0.9);
    transition: transform 0.3s ease;
  }

  .gm-portfolio .modal-backdrop.show .modal-content {
    transform: scale(1);
  }

  .gm-portfolio .modal-image {
    max-width: 100%;
    max-height: 85vh;
    border-radius: 12px;
    box-shadow: 0 24px 80px rgba(0,0,0,0.6);
  }

  .gm-portfolio .modal-close {
    position: absolute;
    top: -50px;
    right: 0;
    width: 44px;
    height: 44px;
    border: none;
    background: rgba(245,158,11,0.9);
    color: #0c1220;
    border-radius: 10px;
    font-size: 1.4rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
  }

  .gm-portfolio .modal-close:hover {
    background: var(--clr-accent);
    transform: rotate(90deg);
  }

  /* ══════════════════════════════════════
     RESPONSIVE
  ══════════════════════════════════════ */
  @media (max-width: 991.98px) {
    .gm-portfolio { padding: 80px 0; }
    .gm-portfolio .section-header { margin-bottom: 50px; }
    .gm-portfolio .filter-wrapper { margin-bottom: 40px; }
  }

  @media (max-width: 575.98px) {
    .gm-portfolio { padding: 60px 0; }
    .gm-portfolio .filter-tabs { padding: 6px; }
    .gm-portfolio .filter-btn { padding: 8px 16px; font-size: 0.82rem; }
    .gm-portfolio .card-content { padding: 18px; }
  }
`;

/* ─────────────────────────────────────────────
   Portfolio Data
   ───────────────────────────────────────────── */
const PROJECTS = [
  {
    id: 1,
    title: "Global Health & Allied Services",
    category: "Full Stack",
    image: insurance,
    description: "Complete insurance platform with policy management, and claims processing etc.",
    tags: ["React.js", "Node.js", "PostgreSQL", "Express"],
    link: "https://globalhealthandalliedservices.com",
    filter: "fullstack"
  },
  {
    id: 2,
    title: "FII India Website",
    category: "Frontend",
    image: fii,
    description: "Modern responsive website built with React.js featuring dynamic content and smooth animations.",
    tags: ["React.js", "tailwind css", "CSS3"],
    link: "https://fii-india.in/",
    filter: "frontend"
  },
  {
    id: 3,
    title: "SSCAC Website",
    category: "Frontend",
    image: SSCAC,
    description: "Professional website with clean UI/UX design and optimized performance.",
    tags: ["React.js", "Responsive Design"],
    link: "https://sscac.co.in/",
    filter: "frontend"
  },
  {
    id: 4,
    title: "Global Health Mobile App",
    category: "Mobile App",
    image: App,
    description: "Cross-platform mobile application for health insurance services. go to playstore for download",
    tags: ["React Native", "Redux", "Firebase"],
    link: "#",
    filter: "mobile"
  },
  {
    id: 5,
    title: "E-Commerce Platform",
    category: "Full Stack",
    image: "assets/img/portfolio/portfolio-4.webp",
    description: "Full-featured online store with payment integration, cart management, and admin dashboard Currently under development.",
    tags: ["React.js", "Node.js", "Express", "PostgreSQL"],
    link: "#",
    filter: "fullstack"
  },
  // {
  //   id: 6,
  //   title: "Task Management App",
  //   category: "Mobile App",
  //   image: "assets/img/portfolio/portfolio-11.webp",
  //   description: "Productivity app with real-time sync, notifications, and collaborative features.",
  //   tags: ["React Native", "Node.js", "Socket.io"],
  //   link: "#",
  //   filter: "mobile"
  // }
];

const FILTERS = [
  { label: "All Projects", value: "all" },
  { label: "Full Stack", value: "fullstack" },
  { label: "Frontend", value: "frontend" },
  { label: "Mobile Apps", value: "mobile" }
];

/* ─────────────────────────────────────────────
   Portfolio Component
   ───────────────────────────────────────────── */
const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [modalImage, setModalImage] = useState(null);

  const filteredProjects = activeFilter === "all"
    ? PROJECTS
    : PROJECTS.filter(p => p.filter === activeFilter);

  const openModal = (imageSrc) => setModalImage(imageSrc);
  const closeModal = () => setModalImage(null);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <section id="portfolio" className="gm-portfolio">
        <div className="container">

          {/* ══════ SECTION HEADER ══════ */}
          <div className="section-header">
            <span className="section-label">Portfolio</span>
            <h2 className="section-heading">Featured Projects</h2>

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
              A showcase of web applications, mobile apps, and full-stack solutions
              I've built for real-world clients and personal projects.
            </p>
          </div>

          {/* ══════ FILTER TABS ══════ */}
          <div className="filter-wrapper">
            <div className="filter-tabs">
              {FILTERS.map((filter) => (
                <button
                  key={filter.value}
                  className={`filter-btn ${activeFilter === filter.value ? "active" : ""}`}
                  onClick={() => setActiveFilter(filter.value)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* ══════ PROJECT GRID ══════ */}
          <div className="portfolio-grid">
            <div className="row g-4">
              {filteredProjects.map((project) => (
                <div key={project.id} className="col-lg-6 col-md-6">
                  <div className="portfolio-card">

                    {/* Image */}
                    <div className="card-image-wrap">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="card-image"
                      />

                      {/* Overlay with action buttons */}
                      <div className="card-overlay">
                        <div className="overlay-actions">
                          <button
                            className="action-btn"
                            onClick={() => openModal(project.image)}
                            title="View Image"
                          >
                            <i className="bi bi-eye"></i>
                          </button>
                          {project.link !== "#" && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="action-btn"
                              title="Visit Website"
                            >
                              <i className="bi bi-arrow-up-right"></i>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="card-content">
                      <span className="card-category">{project.category}</span>
                      <h3 className="card-title">{project.title}</h3>
                      <p className="card-desc">{project.description}</p>

                      <div className="card-tags">
                        {project.tags.map((tag, i) => (
                          <span key={i} className="tag">{tag}</span>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ══════ MODAL LIGHTBOX ══════ */}
        <div className={`modal-backdrop ${modalImage ? "show" : ""}`} onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>
            {modalImage && (
              <img src={modalImage} alt="Portfolio" className="modal-image" />
            )}
          </div>
        </div>

        <div>
          <Testimonials />
        </div>

      </section>
    </>
  );
};

export default Portfolio;