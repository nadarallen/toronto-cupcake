"use client";

import React from "react";

export default function Contact() {
  return (
    <>
      <style>{`
        *{margin:0;padding:0;box-sizing:border-box;font-family:Poppins, sans-serif}
        body{background:#fff5f7;color:#333}
        .offer-bar{background:#ff8fb1;color:white;text-align:center;padding:10px;font-weight:600;letter-spacing:1px}
        .navbar{display:flex;justify-content:space-between;align-items:center;padding:18px 40px;background:white;border-bottom:3px solid #ff8fb1}
        .logo{font-size:26px;font-weight:700;color:#ff4f87;text-decoration:none}
        .nav-links{display:flex;align-items:center}
        .nav-links a{margin-left:25px;text-decoration:none;color:#444;font-weight:600}
        .nav-links a:hover{color:#ff4f87}
        .cart-link{color:#ff4f87 !important; display:flex; align-items:center; gap:5px}
        
        .contact-container{display:flex;justify-content:center;padding:60px 40px;gap:50px;max-width:1000px;margin:0 auto;flex-wrap:wrap}
        .contact-info{flex:1;min-width:300px}
        .contact-info h1{font-size:48px;color:#ff2f70;margin-bottom:20px}
        .contact-info p{font-size:18px;color:#555;margin-bottom:30px}
        .info-item{margin-bottom:20px}
        .info-item h3{color:#ff4f87;margin-bottom:5px}
        
        .contact-form{flex:1;min-width:350px;background:white;padding:40px;border-radius:20px;box-shadow:0 10px 30px rgba(0,0,0,0.08)}
        .form-group{margin-bottom:20px}
        .form-group label{display:block;margin-bottom:8px;font-weight:600;color:#555}
        .form-group input, .form-group textarea{width:100%;padding:12px 15px;border:1px solid #ddd;border-radius:8px;font-family:inherit;font-size:15px}
        .form-group textarea{resize:vertical;min-height:120px}
        .submit-btn{background:#ff2f70;color:white;padding:14px 30px;border-radius:40px;border:none;font-weight:700;cursor:pointer;width:100%;font-size:16px}
        .submit-btn:hover{background:#e61e5d}
        
        .footer{background:#ff8fb1;color:white;text-align:center;padding:20px;margin-top:50px}
      `}</style>

      <div className="offer-bar">BUY 2 DOZEN CUPCAKES, GET 1 DOZEN FREE</div>

      <nav className="navbar">
        <a href="/" className="logo">TORONTO CUPCAKES</a>
        <div className="nav-links">
          <a href="/about">About</a>
          <a href="/shop">Shop</a>
          <a href="/contact">Contact</a>
          <a href="/cart" className="cart-link">🛒 Cart</a>
        </div>
      </nav>

      <div className="contact-container">
        <div className="contact-info">
          <h1>Get in Touch</h1>
          <p>Have questions about catering, special orders, or just want to say hi? We'd love to hear from you!</p>
          
          <div className="info-item">
            <h3>Visit Us</h3>
            <p>123 Sweet Street<br />Toronto, ON M5V 2K7</p>
          </div>
          
          <div className="info-item">
            <h3>Call Us</h3>
            <p>(416) 555-BAKE</p>
          </div>
          
          <div className="info-item">
            <h3>Email Us</h3>
            <p>hello@torontocupcakes.com</p>
          </div>
        </div>
        
        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="john@example.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" placeholder="How can we help you?" required></textarea>
          </div>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>

      <footer className="footer">© 2026 Toronto Cupcakes | Made with ❤</footer>
    </>
  );
}
