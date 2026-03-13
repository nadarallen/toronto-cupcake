import React from "react";

export default function About() {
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
        .about-section{padding:80px 40px;text-align:center;max-width:800px;margin:0 auto}
        .about-section h1{font-size:48px;color:#ff2f70;margin-bottom:30px}
        .about-section p{font-size:18px;line-height:1.8;color:#555;margin-bottom:20px}
        .about-image{width:100%;border-radius:20px;margin-top:40px;box-shadow:0 15px 30px rgba(0,0,0,0.1)}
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

      <section className="about-section">
        <h1>About Us</h1>
        <p>
          Founded in 2010, Toronto Cupcakes has been a staple of the city's sweeter side. 
          We believe in baking with love, using only the finest ingredients to create 
          memorable treats for every occasion.
        </p>
        <p>
          Our team of passionate bakers starts early every morning, ensuring that 
          every cupcake you take home is fresh, moist, and absolute perfection.
        </p>
        <img src="https://images.unsplash.com/photo-1557925923-33b2512ea2aa?auto=format&fit=crop&w=800&q=80" alt="Bakery display" className="about-image" />
      </section>

      <footer className="footer">© 2026 Toronto Cupcakes | Made with ❤</footer>
    </>
  );
}
