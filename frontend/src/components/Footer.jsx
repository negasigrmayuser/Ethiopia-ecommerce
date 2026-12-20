
import React from 'react'
import { Link } from 'react-router'
import '../style/Footer.css'

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">
          <h2>NEGA<span>STORE</span></h2>

          <p>
            Discover quality products, great prices, and
            a better shopping experience. Your style,
            your choice, your store.
          </p>

          <div className="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              Facebook
            </a>

            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>

            <a href="https://tiktok.com" target="_blank" rel="noreferrer">
              TikTok
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/product">Shop</Link></li>
            <li><Link to="/cart">My Cart</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-column">
          <h3>Categories</h3>

          <ul>
            <li><Link to="/mens">Men's Collection</Link></li>
            <li><Link to="/womens">Women's Collection</Link></li>
            <li><Link to="/kid">Kids Collection</Link></li>
            <li><Link to="/product">All Products</Link></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div className="footer-column">
          <h3>Customer Support</h3>

          <ul>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#faq">FAQs</a></li>
            <li><a href="#shipping">Shipping Information</a></li>
            <li><a href="#returns">Returns & Refunds</a></li>
          </ul>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Nega Store.
          All rights reserved.
        </p>

        <div className="footer-bottom-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
        </div>

      </div>

    </footer>
  )
}

export default Footer
