import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./Footer.css";

const INSTAGRAM_URL = "https://www.instagram.com/kings_11_resort";

const services = [
  "Private Events",
  "Weddings",
  "Corporate Stays",
  "Excursions",
  "Airport Transfer",
];

const scrollToTop = () => {
  try {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.2 });
      return;
    }
  } catch (e) {}
  window.scrollTo({ top: 0, behavior: "smooth" });
};

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <motion.div
        className="footer-inner"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* TOP COLUMNS */}
        <div className="footer-top">
          {/* BRAND */}
          <div className="footer-brand">
            <Link to="/" className="footer-brand-name section-heading">
              King 11 Resort
            </Link>

            <p className="footer-brand-tagline page-text">
              A sanctuary of calm, luxury, and natural beauty — crafted
              for those who seek the extraordinary.
            </p>

            <div className="footer-social">
              <a
                href={INSTAGRAM_URL}
                className="footer-social-link"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          {/* EXPLORE */}
          <div className="footer-column">
            <span className="footer-col-title section-subheading">Explore</span>

            <ul className="footer-col-links">
              <li><Link className="page-text" to="/about">About Us</Link></li>
              <li><Link className="page-text" to="/rooms">Rooms & Suites</Link></li>
              <li><Link className="page-text" to="/gallery">Gallery</Link></li>
              <li><Link className="page-text" to="/contact">Contact & Booking</Link></li>
            </ul>
          </div>

          {/* SERVICES */}
          <div className="footer-column">
            <span className="footer-col-title section-subheading">Services</span>

            <ul className="footer-col-links">
              {services.map((service) => (
                <li key={service}>
                  <Link className="page-text" to="/contact">{service}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT (back-to-top button sits in its bottom-right corner) */}
          <div className="footer-column footer-contact">
            <span className="footer-col-title section-subheading">Contact</span>

            <ul className="footer-col-links">
              <li>
                <a className="page-text" href="tel:+18005464611">
                  +1 (800) KING-11
                </a>
              </li>
              <li>
                <a className="page-text" href="mailto:reservations@king11resort.com">
                  reservations@king11resort.com
                </a>
              </li>
              <li>
                <Link className="page-text" to="/contact">
                  Lakeside Hills, Nature Reserve District
                </Link>
              </li>
            </ul>

            <button
              type="button"
              className="footer-top-btn"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19V5" />
                <path d="M5 12l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* LARGE BRAND WORDMARK */}
        <div className="footer-wordmark-wrap">
          <Link to="/" className="footer-wordmark section-heading">
            KING 11 RESORT
          </Link>
        </div>

        {/* BOTTOM BAR */}
        <div className="footer-bottom">
          <span className="footer-copy page-text">
            © {currentYear} King 11 Resort. All rights reserved.
          </span>

          <div className="footer-legal">
            <Link className="page-text" to="/privacy-policy">Privacy Policy</Link>
            <Link className="page-text" to="/terms">Terms of Use</Link>
            <Link className="page-text" to="/cookie-policy">Cookie Settings</Link>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}

export default Footer;