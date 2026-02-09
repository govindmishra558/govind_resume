import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-dark text-light pt-5 pb-4">
      <div className="container">

        <div className="row text-center text-md-start">

          {/* About */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Govind Mishra</h5>
            <p className="small text-secondary">
              Full Stack & Mobile App Developer building scalable web and mobile
              solutions with modern technologies.
            </p>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold">Contact</h6>
            <p className="mb-1">
              📞 <a href="tel:8429966875" className="text-light text-decoration-none">8429966875</a>
            </p>
            <p className="mb-1">
              ✉️ <a href="mailto:govindmishra7755@gmail.com" className="text-light text-decoration-none">
                govindmishra7755@gmail.com
              </a>
            </p>
            <p className="mb-1">
              💬 <a
                href="https://wa.me/918429966875"
                target="_blank"
                rel="noreferrer"
                className="text-light text-decoration-none"
              >
                WhatsApp Chat
              </a>
            </p>
          </div>

          {/* Social Links */}
          <div className="col-md-4 mb-4 text-md-end">
            <h6 className="fw-bold">Follow Me</h6>
            <div className="d-flex justify-content-center justify-content-md-end gap-3 fs-5">
              <a href="https://www.linkedin.com/in/govind-mishra-515958269?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer" className="text-light">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="https://www.instagram.com/mishra_govind_84?igsh=MWlsbjg3NHdqMWltdA==" target="_blank" rel="noreferrer" className="text-light">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://github.com/govindmishra558" target="_blank" rel="noreferrer" className="text-light">
                <i className="bi bi-github"></i>
              </a>
              <a href="https://wa.me/918429966875" target="_blank" rel="noreferrer" className="text-light">
                <i className="bi bi-whatsapp"></i>
              </a>
            </div>
          </div>

        </div>

        <hr className="border-secondary" />

        {/* Bottom */}
        <div className="text-center small text-secondary">
          © {year} <strong>Govind Mishra</strong> | All Rights Reserved
        </div>

      </div>
    </footer>
  );
};

export default Footer;
