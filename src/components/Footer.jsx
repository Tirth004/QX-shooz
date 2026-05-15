import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">

          {/* 1. Information */}
          <div>
            <h4 className="footer-col-title">INFOMATION</h4>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/about">Privacy Policy</Link></li>
              <li><Link to="/about">Returns Policy</Link></li>
              <li><Link to="/about">Shipping Policy</Link></li>
              <li><Link to="/about">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h4 className="footer-col-title">QUICK LINKS</h4>
            <ul className="footer-links">
              <li><Link to="/about">My Account</Link></li>
              <li><Link to="/cart">My Cart</Link></li>
              <li><Link to="/about">Size Chart</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
              <li><Link to="/about">Gift Card</Link></li>
            </ul>
          </div>

          <div className="footer-center-col">
            <Link to="/" className="footer-logo">
              <span className="logo-text">SHO<img src="/assets/images/imgi_88_logo.png" alt="O" style={{ height: 28, margin: '0 2px' }} />Z</span>
            </Link>
            <div className="footer-contact-info">
              <p>T: + (08) 9055 0269</p>
              <p>E: example@example.com</p>
              <p>50 Porana Place, West Casuarinas,<br />Western Australia, Australia.</p>
            </div>
          </div>

          {/* 4. Categories */}
          <div>
            <h4 className="footer-col-title">CATEGORIES</h4>
            <ul className="footer-links">
              <li><Link to="/shop">Athletic Footwear</Link></li>
              <li><Link to="/shop">Boots for Every Occasion</Link></li>
              <li><Link to="/shop">Luxury Leather Shoes</Link></li>
              <li><Link to="/shop">Sandals & Slides</Link></li>
              <li><Link to="/shop">Sneakerhead's Haven</Link></li>
            </ul>
          </div>

          {/* 5. Support */}
          <div>
            <h4 className="footer-col-title">SUPPORT</h4>
            <ul className="footer-links">
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/blog">Newsletter</Link></li>
              <li><Link to="/about">Gift Cards</Link></li>
              <li><Link to="/about">Sign In</Link></li>
              <li><Link to="/about">My Account</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            Copyright © 2024 <a href="/" style={{ color: "var(--primary)" }}>Shooz.</a> All rights reserved
          </p>
          <div className="footer-payments">
            {/* Real payment icons */}
            <span className="pay-icon">AMEX</span>
            <span className="pay-icon">Apple Pay</span>
            <span className="pay-icon">Diners</span>
            <span className="pay-icon">Discover</span>
            <span className="pay-icon">JCB</span>
            <span className="pay-icon">MC</span>
            <span className="pay-icon">VISA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
