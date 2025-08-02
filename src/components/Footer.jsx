// src/components/Footer/Footer.jsx
import React from 'react';
import '../style.css'; // Custom styles for this design
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="dorik-style-footer">
      <div className="footer-top">
        <h2>Let’s Grow Your Brand Online</h2>
        <a href="/contact-us" className="footer-cta">Get in Touch →</a>
      </div>

      <div className="footer-main container">
        <div className="footer-column brand-column">
          <h3 className="footer-brand text-start">Capyngen Pvt Ltd.</h3>
          <p className="footer-desc">
            India’s top-rated digital marketing agency. We craft strategies to help you connect with your audience and grow faster.
          </p>
          <p className="footer-note">📍 Tower B3, Spaze I-Tech Park, Sector 49, Gurgaon</p>
          <p className="footer-note">📧 <a href="mailto:sales@capyngen.com">sales@capyngen.com</a></p>
        </div>

        <div className="footer-column">
          <h4>Services</h4>
          <ul>
   <li><a href="/services/web-development">Web Development</a></li>
  <li><a href="/services/applications-development">App Development</a></li>
  <li><a href="/services/custom-ai-solutions">Custom AI & ChatGPT Solutions</a></li>
  <li><a href="/services/seo-smm">SEO & SMM</a></li>
  <li><a href="/services/cybersecurity">Cybersecurity</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <ul>
            <li><a href="company-overview/about-us">About Us</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/blogs">Blogs</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/contact-us">Contact</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Follow Us</h4>
        <ul className="footer-links">
      <li>
        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
          <FaFacebookF className="me-2" /> Facebook
        </a>
      </li>
      <li>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
          <FaInstagram className="me-2" /> Instagram
        </a>
      </li>
      <li>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
          <FaLinkedinIn className="me-2" /> LinkedIn
        </a>
      </li>
      <li>
        <a href="https://twitter.com/" target="_blank" rel="noreferrer">
          <FaTwitter className="me-2" /> Twitter
        </a>
      </li>
    </ul>

        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {currentYear} Capyngen Private Limited. All rights reserved.</p>
          <div className="footer-links">
            <a href="/terms">Terms & Conditions</a>
            <a href="/privacy">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
