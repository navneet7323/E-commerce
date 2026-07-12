import React from 'react';

export const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-wrapper">
        <div className="footer-columns">
          {/* Column 1: Online Shopping */}
          <div className="footer-col">
            <h4>ONLINE SHOPPING</h4>
            <ul>
              <li><a href="#product-section">Men</a></li>
              <li><a href="#product-section">Women</a></li>
              <li><a href="#product-section">Kids</a></li>
              <li><a href="#product-section">Home & Living</a></li>
              <li><a href="#product-section">Beauty</a></li>
              <li><a href="#product-section">Gift Cards</a></li>
            </ul>
          </div>

          {/* Column 2: Customer Policies */}
          <div className="footer-col">
            <h4>CUSTOMER POLICIES</h4>
            <ul>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#t-and-c">T&C</a></li>
              <li><a href="#terms-of-use">Terms Of Use</a></li>
              <li><a href="#track-orders">Track Orders</a></li>
              <li><a href="#shipping">Shipping</a></li>
              <li><a href="#returns">Cancellation & Returns</a></li>
            </ul>
          </div>

          {/* Column 3: Keep in touch */}
          <div className="footer-col keep-in-touch-col">
            <h4>KEEP IN TOUCH</h4>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn facebook" aria-label="Facebook">
                <span>📘</span>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn instagram" aria-label="Instagram">
                <span>📸</span>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn twitter" aria-label="Twitter">
                <span>🐦</span>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn youtube" aria-label="YouTube">
                <span>📺</span>
              </a>
            </div>
            
            <div className="footer-guarantee">
              <span className="guarantee-icon">🛡️</span>
              <p>
                <strong>100% ORIGINAL</strong> guarantee for all products on shoppulse.com
              </p>
            </div>
            <div className="footer-guarantee">
              <span className="guarantee-icon">🔄</span>
              <p>
                <strong>Return within 14 days</strong> of receiving your order
              </p>
            </div>
          </div>
        </div>
        
        <hr className="footer-divider" />
        
        {/* Bottom Section */}
        <div className="footer-bottom">
          <p className="copyright-text">
            © {new Date().getFullYear()} www.shoppulse.com. All rights reserved.
          </p>
          <p className="developer-tag">
            made with ❤️ by Navneet
          </p>
        </div>
      </div>
    </footer>
  );
};
