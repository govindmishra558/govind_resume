import React, { useState, useEffect, useRef } from "react";
import photo1 from "../../assets/image/Homephoto1.png"
import resume from "../../assets/image/Govind-resume.pdf"
import { Link } from "react-router-dom";

/* ─────────────────────────────────────────────
   CSS — all scoped under .gm-hero so it never
   leaks into other pages
   ───────────────────────────────────────────── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,600&family=Outfit:wght@300;400;500;600&display=swap');

  /* ══════ variables (same palette as Navbar) ══════ */
  .gm-hero {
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

  /* ══════ section root ══════ */
  .gm-hero {
    font-family: var(--font-body);
    background: var(--clr-bg);
    min-height: 100vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    padding: 100px 0 80px;   /* top pad clears navbar */
  }

  /* ── ambient gradient blobs ── */
  .gm-hero::before,
  .gm-hero::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    filter: blur(120px);
    pointer-events: none;
    z-index: 0;
  }
  .gm-hero::before {
    width: 500px; height: 500px;
    background: rgba(245, 158, 11, 0.07);
    top: -120px; left: -100px;
  }
  .gm-hero::after {
    width: 420px; height: 420px;
    background: rgba(99, 102, 241, 0.06);
    bottom: -80px; right: -60px;
  }

  /* ── grid dot overlay ── */
  .gm-hero .grid-overlay {
    position: absolute; inset: 0; z-index: 0;
    background-image:
      radial-gradient(circle, rgba(245,158,11,.06) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }

  /* everything above blobs */
  .gm-hero .container { position: relative; z-index: 1; }

  /* ══════════════════════════════════════
     KEYFRAMES
  ══════════════════════════════════════ */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeRight {
    from { opacity: 0; transform: translateX(36px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes zoomIn {
    from { opacity: 0; transform: scale(0.88); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%      { transform: translateY(-14px); }
  }
  @keyframes spinSlow {
    to { transform: rotate(360deg); }
  }

  /* ══════ LEFT COLUMN — text ══════ */

  /* heading */
  .gm-hero .hero-heading {
    font-family: var(--font-display);
    font-size: clamp(2.4rem, 5.5vw, 3.6rem);
    font-weight: 700;
    line-height: 1.15;
    color: var(--clr-text-hi);
    margin-bottom: 20px;
    opacity: 0;
    animation: fadeUp .7s cubic-bezier(.4,0,.2,1) .15s forwards;
  }
  .gm-hero .hero-heading .accent { color: var(--clr-accent); font-style: italic; }

  /* sub-text */
  .gm-hero .hero-lead {
    font-size: 1.05rem;
    font-weight: 300;
    color: var(--clr-text);
    line-height: 1.75;
    max-width: 480px;
    margin-bottom: 32px;
    opacity: 0;
    animation: fadeUp .7s cubic-bezier(.4,0,.2,1) .3s forwards;
  }

  /* ── CTA buttons ── */
  .gm-hero .cta-wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-bottom: 48px;
    opacity: 0;
    animation: fadeUp .7s cubic-bezier(.4,0,.2,1) .45s forwards;
  }

  .gm-hero .btn-primary-gm {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 13px 28px;
    border-radius: 10px;
    background: linear-gradient(135deg, var(--clr-accent), #f97316);
    color: #0c1220;
    font-family: var(--font-body);
    font-weight: 600;
    font-size: 0.92rem;
    text-decoration: none;
    letter-spacing: 0.3px;
    box-shadow: 0 4px 20px rgba(245,158,11,.3);
    transition: transform .22s ease, box-shadow .22s ease;
  }
  .gm-hero .btn-primary-gm:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 28px rgba(245,158,11,.4);
  }

  .gm-hero .btn-outline-gm {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 28px;
    border-radius: 10px;
    border: 1px solid var(--clr-border);
    background: transparent;
    color: var(--clr-text-hi);
    font-family: var(--font-body);
    font-weight: 500;
    font-size: 0.92rem;
    text-decoration: none;
    letter-spacing: 0.3px;
    transition: border-color .22s, background .22s, transform .22s;
  }
  .gm-hero .btn-outline-gm:hover {
    border-color: var(--clr-accent);
    background: rgba(245,158,11,.06);
    transform: translateY(-2px);
  }

  /* ── Stats row ── */
  .gm-hero .stats-row {
    display: flex;
    flex-wrap: wrap;
    gap: 36px;
    opacity: 0;
    animation: fadeUp .7s cubic-bezier(.4,0,.2,1) .6s forwards;
  }
  .gm-hero .stat-item { text-align: left; }
  .gm-hero .stat-number {
    display: block;
    font-family: var(--font-display);
    font-size: 1.9rem;
    font-weight: 700;
    color: var(--clr-accent);
    line-height: 1;
    margin-bottom: 4px;
  }
  .gm-hero .stat-label {
    display: block;
    font-size: 0.78rem;
    font-weight: 500;
    color: var(--clr-text);
    text-transform: uppercase;
    letter-spacing: 1.2px;
  }

  /* ══════ RIGHT COLUMN — image frame ══════ */
  .gm-hero .hero-image-wrap {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 420px;
    opacity: 0;
    animation: zoomIn .8s cubic-bezier(.4,0,.2,1) .35s forwards;
  }

  /* main image */
  .gm-hero .hero-img {
    width: 600px; height: 360px;
    object-fit: cover;
    border-radius: 22px;
    position: relative;
    z-index: 2;
    box-shadow: 0 24px 60px rgba(0,0,0,.45);
  }

  /* ── amber border frame (floats behind image) ── */
  .gm-hero .frame-border {
    position: absolute;
    width: 300px; height: 360px;
    border: 2px solid var(--clr-accent);
    border-radius: 22px;
    top: 50%; left: 50%;
    transform: translate(calc(-50% + 18px), calc(-50% + 18px));
    opacity: 0.35;
    z-index: 1;
    animation: float 5s ease-in-out infinite;
  }

  /* ── decorative blobs on image ── */
  .gm-hero .deco-blob {
    position: absolute;
    border-radius: 50%;
    z-index: 3;
  }
  .gm-hero .deco-blob-1 {
    width: 80px; height: 80px;
    background: linear-gradient(135deg, var(--clr-accent), #f97316);
    bottom: 30px; right: 18px;
    box-shadow: 0 8px 28px rgba(245,158,11,.35);
    animation: float 4s ease-in-out .5s infinite;
  }
  .gm-hero .deco-blob-2 {
    width: 52px; height: 52px;
    background: linear-gradient(135deg, #6366f1, #818cf8);
    top: 28px; left: 28px;
    box-shadow: 0 6px 20px rgba(99,102,241,.3);
    animation: float 5.5s ease-in-out 1s infinite;
  }

  /* ── spinning ring ── */
  .gm-hero .spin-ring {
    position: absolute;
    width: 120px; height: 120px;
    border: 2px dashed rgba(245,158,11,.25);
    border-radius: 50%;
    top: 12px; right: 30px;
    z-index: 0;
    animation: spinSlow 14s linear infinite;
  }

  /* ══════ RESPONSIVE ══════ */
  @media (max-width: 991.98px) {
    .gm-hero { padding: 110px 0 60px; }
    .gm-hero .hero-image-wrap {
      height: 320px;
      margin-top: 44px;
    }
    .gm-hero .hero-img { width: 300px; height: 390px; }
    .gm-hero .frame-border { width: 240px; height: 290px; }
  }
  @media (max-width: 575.98px) {
    .gm-hero .hero-image-wrap { height: 280px; }
    .gm-hero .hero-img { width: 300px; height: 250px; }
    .gm-hero .frame-border { width: 200px; height: 250px; }
    .gm-hero .stats-row { gap: 24px; }
  }
`;

/* ─────────────────────────────────────────────
   Animated counter hook — counts up when visible
   ───────────────────────────────────────────── */
function useCounter(target, duration = 1600) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasRun.current) return;
        hasRun.current = true;

        const start = performance.now();
        const animate = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * target));
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

/* small wrapper so each stat gets its own counter */
function AnimatedStat({ number, label }) {
  const { count, ref } = useCounter(number);
  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-number">{count}+</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Home component
   ───────────────────────────────────────────── */
const Home = () => {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <section className="gm-hero">
        {/* dot grid texture */}
        <div className="grid-overlay" />

        <div className="container">
          <div className="row align-items-center">

            {/* ── LEFT — text ── */}
            <div className="col-lg-6">

              <h1 className="hero-heading"> 
                Turning Ideas<br />
            Into Scalable<span className="accent"> Web Solutions</span>
              </h1>

              <p className="hero-lead">
                I’m <span style={{color:"yellow"}}>Govind Mishra</span>, a results-driven <span style={{color:"yellow"}}>Full Stack Developer</span> with 3 years of hands-on experience in developing scalable web and mobile applications. My core expertise lies in Node.js, Express.js, React, React Native, JavaScript, and PostgreSQL. I focus on building high-performance, user-centric solutions that transform ideas into impactful digital experiences.
              </p>

              <div className="cta-wrap">
                <a href={resume} className="btn-primary-gm">
                  View My Resume 
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                  </svg>
                </a>
                <Link to="/contact" className="btn-outline-gm">
                  Let's Connect
                </Link>
              </div>

              <div className="stats-row">
                <AnimatedStat number={3}   label="Years Experience" />
                <AnimatedStat number={35} label="Projects Completed" />
                <AnimatedStat number={50}  label="Happy Clients" />
              </div>

            </div>

            {/* ── RIGHT — image ── */}
            <div className="col-lg-6">
              <div className="hero-image-wrap">
                {/* spinning dashed ring */}
                {/* <div className="spin-ring" /> */}

                {/* offset amber border frame */}
                {/* <div className="frame-border" /> */}

                {/* profile photo */}
                <img
                  src={photo1}
                  alt="Govind Mishra"
                  className="hero-img"
                />

                {/* floating deco blobs */}
                {/* <div className="deco-blob deco-blob-1" />
                <div className="deco-blob deco-blob-2" /> */}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Home;