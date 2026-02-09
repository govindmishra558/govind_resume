import React, { useState } from "react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');

  /* ══════════════════════════════════════
     VARIABLES
  ══════════════════════════════════════ */
  .gm-contact {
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
  .gm-contact {
    font-family: var(--font-body);
    background: var(--clr-bg);
    position: relative;
    padding: 100px 0;
    overflow: hidden;
  }

  /* ambient gradients */
  .gm-contact::before,
  .gm-contact::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    filter: blur(120px);
    pointer-events: none;
  }
  .gm-contact::before {
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%);
    top: 20%; left: -200px;
  }
  .gm-contact::after {
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%);
    bottom: 10%; right: -150px;
  }

  .gm-contact .container { position: relative; z-index: 1; }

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

  /* ══════════════════════════════════════
     SECTION HEADER
  ══════════════════════════════════════ */
  .gm-contact .section-header {
    text-align: center;
    margin-bottom: 70px;
    opacity: 0;
    animation: fadeUp 0.7s cubic-bezier(.4,0,.2,1) 0.1s forwards;
  }

  .gm-contact .section-label {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--clr-accent);
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 12px;
  }

  .gm-contact .section-heading {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 2.8rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 16px;
    line-height: 1.2;
  }

  .gm-contact .title-decoration {
    width: 140px;
    height: 20px;
    margin: 0 auto 20px;
  }
  .gm-contact .title-decoration svg {
    width: 100%; height: 100%;
  }
  .gm-contact .title-decoration path {
    stroke: var(--clr-accent);
    stroke-dasharray: 300;
    stroke-dashoffset: 300;
    animation: drawLine 1.2s ease-out 0.4s forwards;
  }

  .gm-contact .section-subtitle {
    font-size: 1rem;
    font-weight: 300;
    color: var(--clr-text);
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.7;
  }

  /* ══════════════════════════════════════
     LEFT COLUMN - CONTACT INFO
  ══════════════════════════════════════ */
  .gm-contact .info-wrapper {
    opacity: 0;
    animation: fadeRight 0.8s cubic-bezier(.4,0,.2,1) 0.3s forwards;
  }

  .gm-contact .info-intro {
    margin-bottom: 40px;
  }

  .gm-contact .info-label {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--clr-accent);
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 14px;
  }

  .gm-contact .info-title {
    font-family: var(--font-display);
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    font-weight: 700;
    color: var(--clr-text-hi);
    margin-bottom: 16px;
    line-height: 1.25;
  }

  .gm-contact .info-desc {
    font-size: 1.05rem;
    font-weight: 300;
    color: var(--clr-text);
    line-height: 1.75;
    margin-bottom: 0;
  }

  /* contact info cards */
  .gm-contact .contact-cards {
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-bottom: 32px;
  }

  .gm-contact .contact-card {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 20px 24px;
    background: rgba(17, 26, 46, 0.5);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid var(--clr-border);
    border-radius: 14px;
    transition: all 0.3s ease;
  }

  .gm-contact .contact-card:hover {
    background: rgba(17, 26, 46, 0.7);
    border-color: var(--clr-accent);
    transform: translateX(6px);
  }

  .gm-contact .contact-icon {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    background: linear-gradient(135deg, var(--clr-accent), #f97316);
    color: #0c1220;
    font-size: 1.3rem;
    flex-shrink: 0;
  }

  .gm-contact .contact-details h4 {
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--clr-accent);
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 6px;
  }

  .gm-contact .contact-details p {
    font-size: 1rem;
    font-weight: 500;
    color: var(--clr-text-hi);
    margin: 0;
    line-height: 1.5;
  }

  .gm-contact .contact-details a {
    color: var(--clr-text-hi);
    text-decoration: none;
    transition: color 0.3s ease;
  }

  .gm-contact .contact-details a:hover {
    color: var(--clr-accent);
  }

  /* map link button */
  .gm-contact .map-link {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 14px 26px;
    border-radius: 10px;
    background: rgba(245,158,11,0.1);
    border: 1px solid var(--clr-border);
    color: var(--clr-accent);
    font-family: var(--font-body);
    font-weight: 600;
    font-size: 0.95rem;
    text-decoration: none;
    transition: all 0.3s ease;
  }

  .gm-contact .map-link:hover {
    background: rgba(245,158,11,0.15);
    border-color: var(--clr-accent);
    transform: translateX(4px);
  }

  .gm-contact .map-link svg {
    transition: transform 0.3s ease;
  }

  .gm-contact .map-link:hover svg {
    transform: translateX(4px);
  }

  /* ══════════════════════════════════════
     RIGHT COLUMN - CONTACT FORM
  ══════════════════════════════════════ */
  .gm-contact .form-wrapper {
    opacity: 0;
    animation: fadeLeft 0.8s cubic-bezier(.4,0,.2,1) 0.4s forwards;
  }

  .gm-contact .form-card {
    background: rgba(17, 26, 46, 0.6);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--clr-border);
    border-radius: 20px;
    padding: 44px 40px;
  }

  .gm-contact .form-group {
    margin-bottom: 24px;
  }

  .gm-contact .form-label {
    display: block;
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--clr-text-hi);
    margin-bottom: 10px;
    letter-spacing: 0.3px;
  }

  .gm-contact .form-control {
    width: 100%;
    padding: 14px 18px;
    border: 1px solid var(--clr-border);
    border-radius: 10px;
    background: rgba(12, 18, 32, 0.6);
    color: var(--clr-text-hi);
    font-family: var(--font-body);
    font-size: 0.95rem;
    transition: all 0.3s ease;
  }

  .gm-contact .form-control::placeholder {
    color: var(--clr-text);
    opacity: 0.6;
  }

  .gm-contact .form-control:focus {
    outline: none;
    border-color: var(--clr-accent);
    background: rgba(12, 18, 32, 0.8);
    box-shadow: 0 0 0 3px rgba(245,158,11,0.1);
  }

  .gm-contact .form-control.error {
    border-color: #ef4444;
  }

  .gm-contact .error-text {
    color: #ef4444;
    font-size: 0.82rem;
    margin-top: 6px;
    display: block;
  }

  .gm-contact textarea.form-control {
    min-height: 140px;
    resize: vertical;
  }

  /* submit button */
  .gm-contact .submit-btn {
    width: 100%;
    padding: 16px;
    border: none;
    border-radius: 12px;
    background: linear-gradient(135deg, var(--clr-accent), #f97316);
    color: #0c1220;
    font-family: var(--font-body);
    font-weight: 600;
    font-size: 1rem;
    letter-spacing: 0.3px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 6px 24px rgba(245,158,11,0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .gm-contact .submit-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(245,158,11,0.4);
  }

  .gm-contact .submit-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  /* status messages */
  .gm-contact .status-message {
    padding: 14px 18px;
    border-radius: 10px;
    margin-bottom: 20px;
    font-size: 0.9rem;
    text-align: center;
    animation: fadeUp 0.4s ease;
  }

  .gm-contact .status-message.success {
    background: rgba(34, 197, 94, 0.1);
    border: 1px solid rgba(34, 197, 94, 0.3);
    color: #22c55e;
  }

  .gm-contact .status-message.error {
    background: rgba(239, 68, 68, 0.1);
    border: 1px solid rgba(239, 68, 68, 0.3);
    color: #ef4444;
  }

  /* ══════════════════════════════════════
     RESPONSIVE
  ══════════════════════════════════════ */
  @media (max-width: 991.98px) {
    .gm-contact { padding: 80px 0; }
    .gm-contact .section-header { margin-bottom: 50px; }
    .gm-contact .info-wrapper { margin-bottom: 40px; }
  }

  @media (max-width: 575.98px) {
    .gm-contact { padding: 60px 0; }
    .gm-contact .form-card { padding: 32px 24px; }
    .gm-contact .contact-card { padding: 16px 18px; }
  }
`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!validateForm()) {
      setStatus({ type: "error", message: "Please fix the errors above" });
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission (replace with actual EmailJS or backend API)
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setStatus({
        type: "success",
        message:
          "Thank you for reaching out! I'll get back to you within 24 hours.",
      });

      // Reset form
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again or email me directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <section id="contact" className="gm-contact">
        <div className="container">
          {/* ══════ SECTION HEADER ══════ */}
          <div className="section-header">
            <span className="section-label">Contact</span>
            <h2 className="section-heading">Let's Work Together</h2>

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
              Have a project in mind or just want to chat about ideas? I'd love
              to hear from you. Drop me a message and let's create something
              amazing together.
            </p>
          </div>

          {/* ══════ CONTENT ROW ══════ */}
          <div className="row g-5">
            {/* LEFT - Contact Info */}
            <div className="col-lg-6">
              <div className="info-wrapper">
                <div className="info-intro">
                  <span className="info-label">Get In Touch</span>
                  <h3 className="info-title">
                    Ready to Start Your Next Project?
                  </h3>
                  <p className="info-desc">
                    Whether you need a website, mobile app, or just some
                    technical advice, I'm here to help turn your vision into
                    reality.
                  </p>
                </div>

                <div className="contact-cards">
                  {/* Email Card */}
                  <div className="contact-card">
                    <div className="contact-icon">
                      <i className="bi bi-envelope-at"></i>
                    </div>
                    <div className="contact-details">
                      <h4>Email</h4>
                      <p>
                        <a href="mailto:govindmishra7755@gmail.com">
                          govindmishra7755@gmail.com
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Phone Card */}
                  <div className="contact-card">
                    <div className="contact-icon">
                      <i className="bi bi-telephone"></i>
                    </div>
                    <div className="contact-details">
                      <h4>Phone</h4>
                      <p>
                        <a href="tel:+918429966875">+91 8429966875</a>
                      </p>
                    </div>
                  </div>

                  {/* Location Card */}
                  <div className="contact-card">
                    <div className="contact-icon">
                      <i className="bi bi-geo-alt"></i>
                    </div>
                    <div className="contact-details">
                      <h4>Location</h4>
                      <p>
                        Adarsh Nagar, Sector 62
                        <br />
                        Noida, Uttar Pradesh
                      </p>
                    </div>
                  </div>
                </div>

                {/* Map Link */}
                <a
                  href="https://maps.google.com/?q=Adarsh+Nagar+Sector+62+Noida"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-link"
                >
                  Open in Google Maps
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </a>
              </div>
            </div>

            {/* RIGHT - Contact Form */}
            <div className="col-lg-6">
              <div className="form-wrapper">
                <div className="form-card">
                  {status.message && (
                    <div className={`status-message ${status.type}`}>
                      {status.message}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate>
                    {/* Name Field */}
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className={`form-control ${errors.name ? "error" : ""}`}
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                      />
                      {errors.name && (
                        <span className="error-text">{errors.name}</span>
                      )}
                    </div>

                    {/* Email Field */}
                    <div className="form-group">
                      <label htmlFor="email" className="form-label">
                        Your Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className={`form-control ${errors.email ? "error" : ""}`}
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                      {errors.email && (
                        <span className="error-text">{errors.email}</span>
                      )}
                    </div>

                    {/* Subject Field */}
                    <div className="form-group">
                      <label htmlFor="subject" className="form-label">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        className={`form-control ${errors.subject ? "error" : ""}`}
                        placeholder="Project Inquiry"
                        value={formData.subject}
                        onChange={handleChange}
                      />
                      {errors.subject && (
                        <span className="error-text">{errors.subject}</span>
                      )}
                    </div>

                    {/* Message Field */}
                    <div className="form-group">
                      <label htmlFor="message" className="form-label">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        className={`form-control ${errors.message ? "error" : ""}`}
                        placeholder="Tell me about your project..."
                        value={formData.message}
                        onChange={handleChange}
                      />
                      {errors.message && (
                        <span className="error-text">{errors.message}</span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="submit-btn"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span>Sending...</span>
                          <svg
                            className="spinner"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                          >
                            <circle cx="12" cy="12" r="10" opacity="0.25" />
                            <path
                              d="M12 2a10 10 0 0 1 10 10"
                              strokeLinecap="round"
                            >
                              <animateTransform
                                attributeName="transform"
                                type="rotate"
                                from="0 12 12"
                                to="360 12 12"
                                dur="1s"
                                repeatCount="indefinite"
                              />
                            </path>
                          </svg>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <line x1="22" y1="2" x2="11" y2="13" />
                            <polygon points="22 2 15 22 11 13 2 9 22 2" />
                          </svg>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
