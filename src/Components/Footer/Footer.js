import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaYoutube, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <div className="bs-docs-footer">
      <div className="s-hero-slide s-hero-slide--leading">
        <div className="container s-hero-slide-container">
          <div className="typography-leading-intro">
            <p className="typography-leading-intro">
              In a sport where technology and innovation take centre stage, aerpace is poised to play a key role – <em>to lead, to innovate and to be a force for transformative change.</em>
            </p>
          </div>
        </div>
      </div>

      <nav className="ggr-directory" lang="en-US">
        <div className="gc-container">
          <div className="dt-layout">
            <div className="dt-socials">
              <Link to="/" className="dt-icon dt-icon--logo"></Link>
              <ul className="dt-social-links">
                <li className="dt-social-item">
                  <a
                    href="https://www.facebook.com/Aerpaceofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dt-social-link"
                  >
                    <FaFacebookF /> Facebook
                  </a>
                </li>
                <li className="dt-social-item">
                  <a
                    href="https://www.youtube.com/@aerpace"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dt-social-link"
                  >
                    <FaYoutube /> YouTube
                  </a>
                </li>
                <li className="dt-social-item">
                  <a
                    href="https://twitter.com/aerpaceofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dt-social-link"
                  >
                    <FaTwitter /> Twitter
                  </a>
                </li>
                <li className="dt-social-item">
                  <a
                    href="https://instagram.com/aerpaceofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dt-social-link"
                  >
                    <FaInstagram /> Instagram
                  </a>
                </li>
                <li className="dt-social-item">
                  <a
                    href="https://www.linkedin.com/company/aerpace-official"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dt-social-link"
                  >
                    <FaLinkedin /> LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            <div className="dt-sections">
              <div className="dt-section">
                <div className="dt-section-name">Solutions</div>
                <ul className="dt-section-links">
                  <li className="dt-section-item">
                    <Link to="/aerverse" className="dt-section-link">
                      aerVerse
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="dt-section">
                <div className="dt-section-name">Platform</div>
                <ul className="dt-section-links">
                  <li className="dt-section-item">
                    <Link to="/aerdock" className="dt-section-link">
                      aerDock
                    </Link>
                  </li>
                  <li className="dt-section-item">
                    <Link to="/aerwing" className="dt-section-link">
                      aerWing
                    </Link>
                  </li>
                  <li className="dt-section-item">
                    <Link to="/aercar" className="dt-section-link">
                      aerCar
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="dt-section">
                <div className="dt-section-name">About Us</div>
                <ul className="dt-section-links">
                  <li className="dt-section-item">
                    <Link to="/about" className="dt-section-link">
                      Company
                    </Link>
                  </li>
                  <li className="dt-section-item">
                    <Link to="/news" className="dt-section-link">
                      News
                    </Link>
                  </li>
                  <li className="dt-section-item">
                    <Link to="/investor" className="dt-section-link">
                      Investor Relations
                    </Link>
                  </li>
                  <li className="dt-section-item">
                    <Link to="/racers" className="dt-section-link">
                      Racers
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="dt-section">
                <div className="dt-section-name">Get Support</div>
                <ul className="dt-section-links">
                  <li className="dt-section-item">
                    <Link to="/contact" className="dt-section-link">
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <footer className="ggr-footer">
        <div className="gc-container">
          <div className="ggr-footer-flex">
            <div className="legal">
              <div className="legal-copyright">
                © 2025 aerpace Industries Limited. <span className="nowrap">All rights reserved.</span>
              </div>
              <div className="legal-links"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
