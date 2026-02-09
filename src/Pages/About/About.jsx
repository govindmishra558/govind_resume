import React from "react";
import govingimg from "../../assets/image/govindimg1.png";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');

  /* ══════════════════════════════════════
     VARIABLES
  ══════════════════════════════════════ */
  .gm-about {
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
  .gm-about {
    font-family: var(--font-body);
    background: linear-gradient(180deg, #0c1220 0%, #0f1728 100%);
    position: relative;
    padding: 100px 0;
    overflow: hidden;
  }

  /* ambient gradient blob */
  .gm-about::before {
    content: '';
    position: absolute;
    width: 600px; height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%);
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    filter: blur(100px);
    pointer-events: none;
  }

  .gm-about .container { position: relative; z-index: 1; }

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
  @keyframes fadeRight {
    from { opacity: 0; transform: translateX(-30px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes drawLine {
    to { stroke-dashoffset: 0; }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-12px); }
  }

  /* ══════════════════════════════════════
     SECTION TITLE
  ══════════════════════════════════════ */
  .gm-about .section-header {
    text-align: center;
    margin-bottom: 70px;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.1s forwards;
  }

  .gm-about .section-label {
    display: inline-block;
    font-size: 1.78rem;
    font-weight: 600;
    color: var(--clr-accent);
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 12px;
  }

  .gm-about .section-heading {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 2.8rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 16px;
    line-height: 1.2;
  }

  /* decorative wavy line under title */
  .gm-about .title-decoration {
    width: 140px;
    height: 20px;
    margin: 0 auto 20px;
  }
  .gm-about .title-decoration svg {
    width: 100%;
    height: 100%;
  }
  .gm-about .title-decoration path {
    stroke: var(--clr-accent);
    stroke-dasharray: 300;
    stroke-dashoffset: 300;
    animation: drawLine 1.2s ease-out 0.4s forwards;
  }

  .gm-about .section-subtitle {
    font-size: 1rem;
    font-weight: 300;
    color: var(--clr-text);
    max-width: 560px;
    margin: 0 auto;
    line-height: 1.7;
  }

  /* ══════════════════════════════════════
     IMAGE COLUMN
  ══════════════════════════════════════ */
  .gm-about .image-wrapper {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 40px;
    opacity: 0;
    animation: fadeRight 0.8s cubic-bezier(.4,0,.2,1) 0.3s forwards;
  }

  .gm-about .profile-frame {
    position: relative;
    max-width: 400px;
    width: 100%;
  }

  .gm-about .profile-img {
    width: 100%;
    height: auto;
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.5);
    position: relative;
    z-index: 2;
  }

  /* offset border frame */
  .gm-about .img-border {
    position: absolute;
    width: 100%; height: 100%;
    border: 2px solid var(--clr-accent);
    border-radius: 20px;
    top: 18px; left: 18px;
    z-index: 1;
    opacity: 0.4;
    animation: float 6s ease-in-out infinite;
  }

  /* floating accent circle */
  .gm-about .accent-circle {
    position: absolute;
    width: 100px; height: 100px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--clr-accent), #f97316);
    bottom: -20px; right: -20px;
    z-index: 3;
    box-shadow: 0 8px 32px rgba(245,158,11,0.4);
    animation: float 5s ease-in-out 1s infinite;
  }

  /* ══════════════════════════════════════
     CONTENT COLUMN
  ══════════════════════════════════════ */
  .gm-about .content-wrapper {
    opacity: 0;
    animation: fadeLeft 0.8s cubic-bezier(.4,0,.2,1) 0.4s forwards;
  }

  .gm-about .content-label {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--clr-accent);
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 14px;
  }

  .gm-about .content-title {
    font-family: var(--font-display);
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 18px;
    line-height: 1.25;
  }

  .gm-about .content-lead {
    font-size: 1.05rem;
    font-weight: 300;
    color: var(--clr-text);
    line-height: 1.75;
    margin-bottom: 16px;
  }

  .gm-about .content-text {
    font-size: 0.95rem;
    color: var(--clr-text);
    line-height: 1.7;
    margin-bottom: 32px;
  }

  /* ══════════════════════════════════════
     PERSONAL INFO GRID
  ══════════════════════════════════════ */
  .gm-about .info-grid {
    background: rgba(17, 26, 46, 0.6);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--clr-border);
    border-radius: 16px;
    padding: 28px 24px;
  }

  .gm-about .info-item {
    padding: 12px 0;
  }

  .gm-about .info-label {
    display: block;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--clr-accent);
    text-transform: uppercase;
    letter-spacing: 1.4px;
    margin-bottom: 6px;
  }

  .gm-about .info-value {
    display: block;
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--clr-text-hi);
    line-height: 1.5;
  }

  /* ══════════════════════════════════════
     RESPONSIVE
  ══════════════════════════════════════ */
  @media (max-width: 991.98px) {
    .gm-about { padding: 80px 0; }
    .gm-about .section-header { margin-bottom: 50px; }
    .gm-about .image-wrapper { margin-bottom: 50px; }
  }

  @media (max-width: 575.98px) {
    .gm-about { padding: 60px 0; }
    .gm-about .info-grid { padding: 22px 18px; }
  }
`;

const About = () => {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <section id="about" className="gm-about">
        <div className="container">

          {/* ── Section Title ── */}
          <div className="section-header">
            <span className="section-label">About</span>
            <h2 className="section-heading">Get To Know Me</h2>

            {/* wavy line decoration */}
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
              Passionate about creating seamless digital experiences that merge beautiful design with powerful functionality.
            </p>
          </div>

          {/* ── Content Row ── */}
          <div className="row align-items-center">

            {/* LEFT — Image */}
            <div className="col-lg-6">
              <div className="image-wrapper">
                <div className="profile-frame">
                  <img
                    src={govingimg}
                    alt="Govind Mishra"
                    className="profile-img"
                  />
                  {/* <div className="img-border" />
                  <div className="accent-circle" /> */}
                </div>
              </div>
            </div>

            {/* RIGHT — Content */}
            <div className="col-lg-6">
              <div className="content-wrapper">

                <span className="content-label">About Me</span>

                <h3 className="content-title">
                  Full Stack Developer &amp; App Developer
                </h3>

                <p className="content-lead">
  I design and develop complete web and mobile applications that help businesses and individuals bring their ideas to life. From modern websites to full-featured apps, I focus on creating digital products that are fast, scalable, and easy to use.
</p>

<p className="content-text">
  As a Full Stack and App Developer, I provide end-to-end development services — from planning and UI implementation to backend development and deployment. I enjoy solving real-world problems through clean, efficient code and building solutions that not only look good but also perform reliably. My goal is to deliver technology that adds real value and helps brands grow in the digital world.
</p>


                {/* Personal Info Grid */}
                <div className="info-grid">
                  <div className="row g-3">

                    <div className="col-md-6">
                      <div className="info-item">
                        <span className="info-label">Name</span>
                        <span className="info-value">Govind Mishra</span>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="info-item">
                        <span className="info-label">Phone</span>
                        <span className="info-value">+91 8429966875</span>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="info-item">
                        <span className="info-label">Age</span>
                        <span className="info-value">20 Years</span>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="info-item">
                        <span className="info-label">Email</span>
                        <span className="info-value">govindmishra7755@gmail.com</span>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="info-item">
                        <span className="info-label">Education</span>
                        <span className="info-value">Diploma in Computer Science</span>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="info-item">
                        <span className="info-label">Location</span>
                        <span className="info-value">Noida, Uttar Pradesh</span>
                      </div>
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

export default About;