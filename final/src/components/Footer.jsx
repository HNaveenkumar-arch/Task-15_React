import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2>CarZone</h2>
          <p>Your trusted car showroom platform.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <p>Privacy Policy</p>
          <p>Terms of Service</p>
          <p>Careers</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <p>Instagram | Twitter | Facebook</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 CarZone | Powered by React Hooks</p>
      </div>
    </footer>
  );
}