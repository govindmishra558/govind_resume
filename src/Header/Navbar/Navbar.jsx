import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

/* ─── inject styles once ─── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Outfit:wght@400;500;600&display=swap');

  :root {
    --clr-bg:       #0c1220;
    --clr-glass:    rgba(18, 24, 40, 0.72);
    --clr-accent:   #f59e0b;
    --clr-accent2:  #fbbf24;
    --clr-text:     #cbd5e1;
    --clr-text-hi:  #f1f5f9;
    --clr-border:   rgba(245, 158, 11, 0.18);
    --font-logo:    'Playfair Display', serif;
    --font-body:    'Outfit', sans-serif;
    --radius:       12px;
    --transition:   .28s cubic-bezier(.4,0,.2,1);
  }

  .navbar.easyfolio-nav {
    font-family: var(--font-body) !important;
    background: var(--clr-glass) !important;
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border-bottom: 1px solid var(--clr-border);
    padding: 0.85rem 0 !important;
    transition: padding var(--transition), box-shadow var(--transition);
    box-shadow:
      0 1px 0 rgba(245,158,11,.12),
      0 4px 24px rgba(0,0,0,.25);
  }

  .navbar.easyfolio-nav .navbar-brand {
    font-family: var(--font-logo) !important;
    font-size: 1.55rem !important;
    font-weight: 700;
    color: var(--clr-accent) !important;
    letter-spacing: -0.5px;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 10px;
    transition: transform var(--transition);
  }
  .navbar.easyfolio-nav .navbar-brand:hover {
    transform: scale(1.03);
    color: var(--clr-accent2) !important;
  }
  .navbar.easyfolio-nav .navbar-brand .logo-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px; height: 34px;
    border-radius: 9px;
    background: linear-gradient(135deg, var(--clr-accent), #f97316);
    color: #0c1220;
    font-size: 1.1rem;
    font-weight: 700;
    line-height: 1;
    box-shadow: 0 2px 12px rgba(245,158,11,.35);
  }

  .navbar.easyfolio-nav .navbar-toggler {
    border: 1px solid var(--clr-border) !important;
    border-radius: 10px;
    padding: 0.4rem 0.7rem;
    transition: background var(--transition), border-color var(--transition);
  }
  .navbar.easyfolio-nav .navbar-toggler:hover {
    background: rgba(245,158,11,.1);
    border-color: var(--clr-accent);
  }
  .navbar.easyfolio-nav .navbar-toggler:focus {
    box-shadow: 0 0 0 3px rgba(245,158,11,.25) !important;
  }
  .navbar.easyfolio-nav .navbar-toggler-icon {
    filter: brightness(0) invert(1);
  }

  .navbar.easyfolio-nav .nav-link {
    font-family: var(--font-body);
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--clr-text) !important;
    letter-spacing: 0.3px;
    padding: 0.5rem 1.1rem;
    border-radius: 8px;
    position: relative;
    text-decoration: none;
    transition: color var(--transition), background var(--transition);
  }
  .navbar.easyfolio-nav .nav-link:hover {
    color: var(--clr-text-hi) !important;
    background: rgba(245,158,11,.08);
  }
  .navbar.easyfolio-nav .nav-link.active-link {
    color: var(--clr-text-hi) !important;
    background: rgba(245,158,11,.1);
  }
  .navbar.easyfolio-nav .nav-link.active-link::after {
    content: '';
    position: absolute;
    bottom: 4px;
    left: 50%;
    transform: translateX(-50%);
    width: 22px; height: 2.5px;
    border-radius: 2px;
    background: linear-gradient(90deg, var(--clr-accent), var(--clr-accent2));
  }

  .navbar.easyfolio-nav .social-icon {
    color: var(--clr-text) !important;
    font-size: 1.15rem !important;
    width: 38px; height: 38px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 9px;
    border: 1px solid transparent;
    text-decoration: none;
    transition: color var(--transition), background var(--transition), border-color var(--transition), transform var(--transition);
  }
  .navbar.easyfolio-nav .social-icon:hover {
    color: var(--clr-accent) !important;
    background: rgba(245,158,11,.1);
    border-color: var(--clr-border);
    transform: translateY(-2px);
  }

  @media (max-width: 991.98px) {
    /* ── collapsed by default ── */
    .navbar.easyfolio-nav .navbar-collapse {
      background: rgba(12, 18, 32, 0.92);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-radius: var(--radius);
      border: 1px solid var(--clr-border);
      margin-top: 12px;
      padding: 0 14px;
      box-shadow: 0 8px 32px rgba(0,0,0,.35);

      max-height: 0;
      overflow: hidden;
      opacity: 0;
      transition: max-height 0.35s cubic-bezier(.4,0,.2,1),
                  opacity   0.28s ease,
                  padding   0.35s ease;
    }
    /* ── expanded when .open is added ── */
    .navbar.easyfolio-nav .navbar-collapse.open {
      max-height: 480px;
      opacity: 1;
      padding: 18px 14px 20px;
    }

    .navbar.easyfolio-nav .nav-link {
      padding: 0.65rem 1rem;
      border-radius: 9px;
    }
    .navbar.easyfolio-nav .nav-link.active-link::after {
      display: none;
    }
    .navbar.easyfolio-nav .nav-link.active-link {
      background: rgba(245,158,11,.13);
    }
  }
`;

const NAV_LINKS = [
  { label: "Home", to: "/Home" },
  { label: "About", to: "/about" },
  { label: "Resume", to: "/resume" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false); // React owns open/close

  // Every link click → close the mobile menu
  const closeMenu = () => setMenuOpen(false);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <nav className="navbar navbar-expand-lg navbar-dark easyfolio-nav sticky-top py-3">
        <div className="container">
          {/* ── Logo ── */}
          <Link className="navbar-brand fw-bold" to="/" onClick={closeMenu}>
            <span className="logo-badge">GM</span>
            Govind Mishra
          </Link>

          {/* ── Mobile Toggler ── */}
          <button
            className="navbar-toggler"
            type="button"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`navbar-collapse ${menuOpen ? "open" : ""}`}>
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-2 text-center">
              {NAV_LINKS.map(({ label, to }) => (
                <li className="nav-item" key={to}>
                  <Link
                    className={`nav-link nav-hover ${isActive(to) ? "active-link" : ""}`}
                    to={to}
                    onClick={closeMenu}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Icons */}
            {/* Social Icons */}
            <div className="d-flex gap-2 justify-content-center mt-3 mt-lg-0">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/govind-mishra-515958269"
                className="social-icon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/mishra_govind_84"
                className="social-icon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="bi bi-instagram"></i>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/918429966875?text=Hi%20Govind%20I%20want%20to%20discuss%20a%20project"
 // 👈 apna number daal
                className="social-icon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <i className="bi bi-whatsapp"></i>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
