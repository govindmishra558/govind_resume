import React, { useState, useEffect, useRef } from "react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');

  /* ══════════════════════════════════════
     VARIABLES
  ══════════════════════════════════════ */
  .gm-resume {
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
  .gm-resume {
    font-family: var(--font-body);
    background: var(--clr-bg);
    position: relative;
    padding: 100px 0;
    overflow: hidden;
  }

  /* ambient gradient */
  .gm-resume::before {
    content: '';
    position: absolute;
    width: 700px; height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%);
    top: 20%; right: -200px;
    filter: blur(120px);
    pointer-events: none;
  }

  .gm-resume .container { position: relative; z-index: 1; }

  /* ══════════════════════════════════════
     KEYFRAMES
  ══════════════════════════════════════ */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideRight {
    from { width: 0; }
    to   { width: var(--progress-width); }
  }
  @keyframes drawLine {
    to { stroke-dashoffset: 0; }
  }

  /* ══════════════════════════════════════
     SECTION HEADER
  ══════════════════════════════════════ */
  .gm-resume .section-header {
    text-align: center;
    margin-bottom: 70px;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.1s forwards;
  }

  .gm-resume .section-label {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--clr-accent);
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 12px;
  }

  .gm-resume .section-heading {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 2.8rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 16px;
    line-height: 1.2;
  }

  .gm-resume .title-decoration {
    width: 140px;
    height: 20px;
    margin: 0 auto 20px;
  }
  .gm-resume .title-decoration svg {
    width: 100%; height: 100%;
  }
  .gm-resume .title-decoration path {
    stroke: var(--clr-accent);
    stroke-dasharray: 300;
    stroke-dashoffset: 300;
    animation: drawLine 1.2s ease-out 0.4s forwards;
  }

  .gm-resume .section-subtitle {
    font-size: 1rem;
    font-weight: 300;
    color: var(--clr-text);
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.7;
  }

  /* ══════════════════════════════════════
     SKILLS SECTION
  ══════════════════════════════════════ */
  .gm-resume .skills-wrapper {
    margin-bottom: 100px;
  }

  .gm-resume .skill-card {
    background: rgba(17, 26, 46, 0.6);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--clr-border);
    border-radius: 16px;
    padding: 28px 24px;
    height: 100%;
    transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) forwards;
  }
  .gm-resume .skill-card:hover {
    transform: translateY(-6px);
    border-color: var(--clr-accent);
    box-shadow: 0 12px 40px rgba(245,158,11,0.15);
  }

  /* stagger delays for each card */
  .gm-resume .skill-card:nth-child(1) { animation-delay: 0.2s; }
  .gm-resume .skill-card:nth-child(2) { animation-delay: 0.3s; }
  .gm-resume .skill-card:nth-child(3) { animation-delay: 0.4s; }
  .gm-resume .skill-card:nth-child(4) { animation-delay: 0.5s; }
  .gm-resume .skill-card:nth-child(5) { animation-delay: 0.6s; }
  .gm-resume .skill-card:nth-child(6) { animation-delay: 0.7s; }
  .gm-resume .skill-card:nth-child(7) { animation-delay: 0.8s; }
  .gm-resume .skill-card:nth-child(8) { animation-delay: 0.9s; }

  .gm-resume .skill-icon {
    width: 48px; height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    background: linear-gradient(135deg, var(--clr-accent), #f97316);
    color: #0c1220;
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 16px;
    box-shadow: 0 4px 16px rgba(245,158,11,0.3);
  }

  .gm-resume .skill-name {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--clr-text-hi);
    margin-bottom: 8px;
  }

  .gm-resume .skill-desc {
    font-size: 0.85rem;
    color: var(--clr-text);
    line-height: 1.6;
    margin-bottom: 16px;
  }

  .gm-resume .skill-percentage {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--clr-accent);
    text-align: right;
    margin-bottom: 8px;
  }

  /* progress bar */
  .gm-resume .progress-track {
    width: 100%;
    height: 8px;
    background: rgba(245,158,11,0.1);
    border-radius: 10px;
    overflow: hidden;
  }

  .gm-resume .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--clr-accent), var(--clr-accent2));
    border-radius: 10px;
    width: 0;
    transition: width 1.5s cubic-bezier(.4,0,.2,1);
  }
  .gm-resume .progress-fill.animate {
    width: var(--progress-width);
  }

  /* ══════════════════════════════════════
     RESUME TIMELINE SECTION
  ══════════════════════════════════════ */
  .gm-resume .resume-block {
    margin-bottom: 80px;
  }

  .gm-resume .block-heading {
    font-family: var(--font-display);
    font-size: clamp(1.6rem, 3vw, 2rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 12px;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.2s forwards;
  }

  .gm-resume .block-lead {
    font-size: 1rem;
    font-weight: 300;
    color: var(--clr-text);
    line-height: 1.7;
    margin-bottom: 40px;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.3s forwards;
  }

  /* timeline container */
  .gm-resume .timeline {
    position: relative;
    padding-left: 40px;
  }

  /* vertical line */
  .gm-resume .timeline::before {
    content: '';
    position: absolute;
    left: 16px;
    top: 10px;
    bottom: 10px;
    width: 2px;
    background: linear-gradient(180deg, var(--clr-accent) 0%, rgba(245,158,11,0.2) 100%);
  }

  /* timeline item */
  .gm-resume .timeline-item {
    position: relative;
    padding-bottom: 40px;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) forwards;
  }
  .gm-resume .timeline-item:nth-child(1) { animation-delay: 0.4s; }
  .gm-resume .timeline-item:nth-child(2) { animation-delay: 0.5s; }
  .gm-resume .timeline-item:nth-child(3) { animation-delay: 0.6s; }

  /* dot on timeline */
  .gm-resume .timeline-dot {
    position: absolute;
    left: -32px;
    top: 8px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--clr-accent);
    box-shadow: 0 0 0 4px rgba(245,158,11,0.2);
    z-index: 2;
  }

  .gm-resume .timeline-content {
    background: rgba(17, 26, 46, 0.5);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid var(--clr-border);
    border-radius: 14px;
    padding: 24px;
    transition: transform 0.3s ease, border-color 0.3s ease;
  }
  .gm-resume .timeline-content:hover {
    transform: translateX(6px);
    border-color: var(--clr-accent);
  }

  .gm-resume .timeline-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 14px;
  }

  .gm-resume .timeline-company {
    font-size: 1.05rem;
    font-weight: 600;
    color: var(--clr-accent);
  }

  .gm-resume .timeline-period {
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--clr-text);
    padding: 4px 12px;
    background: rgba(245,158,11,0.1);
    border-radius: 6px;
  }

  .gm-resume .timeline-position {
    font-size: 1.15rem;
    font-weight: 600;
    color: var(--clr-text-hi);
    margin-bottom: 12px;
  }

  .gm-resume .timeline-desc {
    font-size: 0.92rem;
    color: var(--clr-text);
    line-height: 1.7;
    margin-bottom: 12px;
  }

  .gm-resume .timeline-desc ul {
    margin: 12px 0 0 20px;
    padding: 0;
  }
  .gm-resume .timeline-desc li {
    margin-bottom: 8px;
    color: var(--clr-text);
    line-height: 1.6;
  }

  /* ══════════════════════════════════════
     RESPONSIVE
  ══════════════════════════════════════ */
  @media (max-width: 991.98px) {
    .gm-resume { padding: 80px 0; }
    .gm-resume .section-header { margin-bottom: 50px; }
    .gm-resume .skills-wrapper { margin-bottom: 70px; }
  }

  @media (max-width: 575.98px) {
    .gm-resume { padding: 60px 0; }
    .gm-resume .timeline { padding-left: 30px; }
    .gm-resume .timeline::before { left: 11px; }
    .gm-resume .timeline-dot { left: -27px; }
  }
`;

/* ─────────────────────────────────────────────
   Skills data
   ───────────────────────────────────────────── */
const SKILLS = [
  {
    name: "React.js",
    icon: "⚛️",
    percentage: 90,
    desc: "Building dynamic and scalable web applications",
  },
  {
    name: "Node.js",
    icon: "🟢",
    percentage: 85,
    desc: "Backend development and server-side logic",
  },
  {
    name: "Express.js",
    icon: "🚀",
    percentage: 85,
    desc: "Creating RESTful APIs and backend architecture",
  },
  {
    name: "JavaScript",
    icon: "JS",
    percentage: 90,
    desc: "Modern ES6+ JavaScript and application logic",
  },
  {
    name: "PostgreSQL",
    icon: "🐘",
    percentage: 80,
    desc: "Relational database design and query optimization",
  },
  {
    name: "MongoDB",
    icon: "🍃",
    percentage: 75,
    desc: "NoSQL database modeling and integration",
  },
  {
    name: "React Native",
    icon: "📱",
    percentage: 85,
    desc: "Cross-platform mobile app development",
  },
  {
    name: "Git",
    icon: "⚡",
    percentage: 88,
    desc: "Version control and team collaboration",
  },
  {
    name: "GitHub",
    icon: "🐙",
    percentage: 85,
    desc: "Repository management and project hosting",
  },
];

/* ─────────────────────────────────────────────
   Skill card with intersection observer for progress animation
   ───────────────────────────────────────────── */
function SkillCard({ skill }) {
  const [animate, setAnimate] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimate(true);
      },
      { threshold: 0.3 },
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="col-md-6 col-lg-3" ref={cardRef}>
      <div className="skill-card">
        <div className="skill-icon">{skill.icon}</div>
        <h3 className="skill-name">{skill.name}</h3>
        <p className="skill-desc">{skill.desc}</p>
        <div className="skill-percentage">{skill.percentage}%</div>
        <div className="progress-track">
          <div
            className={`progress-fill ${animate ? "animate" : ""}`}
            style={{ "--progress-width": `${skill.percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Resume Component
   ───────────────────────────────────────────── */
const Resume = () => {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <section id="resume" className="gm-resume">
        <div className="container">
          {/* ══════ SKILLS SECTION ══════ */}
          <div className="section-header">
            <span className="section-label">Skills</span>
            <h2 className="section-heading">Technical Expertise</h2>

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
              A comprehensive toolkit spanning full-stack development, mobile
              apps, and modern design principles.
            </p>
          </div>

          <div className="skills-wrapper">
            <div className="row g-4">
              {SKILLS.map((skill, i) => (
                <SkillCard key={i} skill={skill} />
              ))}
            </div>
          </div>

          {/* ══════ RESUME TIMELINE ══════ */}
          <div className="section-header" style={{ marginTop: "80px" }}>
            <span className="section-label">Resume</span>
            <h2 className="section-heading">Professional Journey</h2>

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
              My experience building solutions and continuously learning new
              technologies.
            </p>
          </div>

          {/* ── Work Experience ── */}
          <div className="resume-block">
            <h3 className="block-heading">Work Experience</h3>
            <p className="block-lead">
              Real-world projects where I've applied my skills to deliver
              impactful digital products.
            </p>

            <div className="timeline">
              {/* Current Job */}
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h4 className="timeline-company">
                      Global Health And Allied Services
                    </h4>
                    <span className="timeline-period">Apr 2025 - Present</span>
                  </div>
                  <h5 className="timeline-position">Software Developer</h5>
                  <div className="timeline-desc">
                    <p>
                      Working as a Full-Time Software Developer, building
                      scalable web applications and contributing to real-world
                      healthcare and business solutions.
                    </p>
                    <ul>
                      <li>
                        Developing and maintaining production-level web
                        applications
                      </li>
                      <li>
                        Working with modern technologies to improve performance
                        and user experience
                      </li>
                      <li>
                        Collaborating with cross-functional teams in a hybrid
                        work environment
                      </li>
                      <li>
                        Implementing scalable frontend and backend solutions
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Previous Company */}
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h4 className="timeline-company">UDICHI INDIA PVT. LTD.</h4>
                    <span className="timeline-period">2024 (6 Months)</span>
                  </div>
                  <h5 className="timeline-position">Frontend Developer</h5>
                  <div className="timeline-desc">
                    <p>
                      Worked as a Frontend Developer after completing my
                      diploma, focusing on building responsive and user-friendly
                      interfaces for web applications.
                    </p>
                    <ul>
                      <li>Developed modern UI using React and JavaScript</li>
                      <li>Converted designs into functional web interfaces</li>
                      <li>
                        Improved performance and responsiveness of applications
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Internship / Training */}
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h4 className="timeline-company">
                      MERN Stack Internship & Training (APNA COLLEGE)
                    </h4>
                    <span className="timeline-period">2022 - 2023</span>
                  </div>
                  <h5 className="timeline-position">
                    Full Stack Developer Trainee
                  </h5>
                  <div className="timeline-desc">
                    <p>
                      Completed professional training and certification in MERN
                      Stack development, gaining hands-on experience in full
                      stack web application development.
                    </p>
                    <ul>
                      <li>
                        Built full stack projects using MongoDB, Express, React,
                        and Node.js
                      </li>
                      <li>
                        Learned REST API development and database management
                      </li>
                      <li>
                        Strengthened problem-solving and real-world development
                        skills
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Personal Projects */}
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h4 className="timeline-company">Personal Projects</h4>
                    <span className="timeline-period">2021 - 2022</span>
                  </div>
                  <h5 className="timeline-position">
                    Self-Learning & Development
                  </h5>
                  <div className="timeline-desc">
                    <p>
                      Built multiple personal projects to strengthen my
                      foundation in web development, mobile apps, and modern
                      UI/UX practices.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Education ── */}
          <div className="resume-block">
            <h3 className="block-heading">Education</h3>
            <p className="block-lead">
              Academic foundation in computer science and continuous self-driven
              learning.
            </p>

            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h4 className="timeline-company">
                      MAHAMAYA POLYTECHNIC OF INFORMATION & TECHNOLOGY
                    </h4>
                    <span className="timeline-period">2022 - 2024</span>
                  </div>
                  <h5 className="timeline-position">
                    Diploma in Computer Science
                  </h5>
                  <div className="timeline-desc">
                    <p>
                      Comprehensive coursework covering programming
                      fundamentals, data structures, algorithms, databases, and
                      software engineering principles.
                    </p>
                  </div>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-item">
                  <div className="timeline-dot" />
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4 className="timeline-company">
                        Higher Secondary Education (12th)
                      </h4>
                      <span className="timeline-period">2020 - 2022</span>
                    </div>
                    <h5 className="timeline-position">Mathematics Stream</h5>
                    <div className="timeline-desc">
                      <p>
                        Completed 12th grade with a focus on Mathematics,
                        building strong analytical and problem-solving skills.
                        Achieved approximately 80% marks.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="timeline-item">
                  <div className="timeline-dot" />
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4 className="timeline-company">
                        Secondary Education (10th)
                      </h4>
                    </div>
                    <div className="timeline-desc">
                      <p>
                        Completed 10th grade with a solid academic foundation
                        and interest in technical and logical subjects.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Resume;
