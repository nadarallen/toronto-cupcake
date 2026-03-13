"use client";

import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import { useCart } from "./CartContext";

export default function Home() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const { addToCart } = useCart();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <style>{`
        :root {
          --primary: #ff4f87;
          --secondary: #ff8fb1;
          --accent: #ff2f70;
          --dark: #2d3748;
          --light: #fff5f7;
          --white: #ffffff;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
          cursor: none;
        }
        
        body {
          background: var(--light);
          color: var(--dark);
          overflow-x: hidden;
        }

        .cursor-outer {
          position: fixed;
          top: 0;
          left: 0;
          width: 30px;
          height: 30px;
          border: 2px solid var(--primary);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
          transition: width 0.2s, height 0.2s, background-color 0.2s;
        }
        
        .cursor-inner {
          position: fixed;
          top: 0;
          left: 0;
          width: 8px;
          height: 8px;
          background: var(--accent);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
        }

        a:hover ~ .cursor-outer, button:hover ~ .cursor-outer {
          width: 50px;
          height: 50px;
          background-color: rgba(255, 79, 135, 0.1);
        }

        .offer-bar {
          background: var(--secondary);
          color: white;
          text-align: center;
          padding: 12px;
          font-weight: 600;
          letter-spacing: 2px;
          font-size: 14px;
          animation: slideDown 0.5s ease-out;
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 5%;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          position: sticky;
          top: 0;
          z-index: 1000;
          border-bottom: 2px solid var(--secondary);
          transition: all 0.3s ease;
        }

        .logo {
          font-size: 28px;
          font-weight: 800;
          color: var(--primary);
          text-decoration: none;
          letter-spacing: -1px;
          position: relative;
        }
        
        .logo::after {
          content: '';
          position: absolute;
          width: 8px;
          height: 8px;
          background: var(--accent);
          border-radius: 50%;
          bottom: 6px;
          right: -12px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .nav-links a {
          text-decoration: none;
          color: var(--dark);
          font-weight: 600;
          font-size: 15px;
          position: relative;
          padding: 5px 0;
          transition: color 0.3s ease;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 0;
          background-color: var(--primary);
          transition: width 0.3s ease;
        }

        .nav-links a:hover {
          color: var(--primary);
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .cart-link {
          color: var(--accent) !important;
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 79, 135, 0.1);
          padding: 8px 16px !important;
          border-radius: 20px;
        }
        
        .cart-link::after {
          display: none;
        }
        
        .cart-link:hover {
          background: rgba(255, 79, 135, 0.2);
          transform: translateY(-2px);
        }

        .hero {
          height: 90vh;
          background: linear-gradient(rgba(255,240,245,0.7), rgba(255,240,245,0.9)),url('https://images.unsplash.com/photo-1559622214-f8a9850965bb?auto=format&fit=crop&w=1400&q=80');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          display: flex;
          align-items: center;
          padding: 0 5%;
          position: relative;
          overflow: hidden;
        }

        .hero-content {
          max-width: 600px;
          animation: fadeInUp 1s ease-out;
          position: relative;
          z-index: 2;
        }

        .hero-content h1 {
          font-size: 80px;
          line-height: 1.1;
          color: var(--accent);
          font-weight: 900;
          margin-bottom: 20px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.05);
        }

        .hero-content p {
          font-size: 20px;
          color: #555;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        .buy-btn {
          display: inline-block;
          background: var(--accent);
          color: white;
          padding: 18px 40px;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 700;
          font-size: 18px;
          letter-spacing: 1px;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 10px 20px rgba(255, 47, 112, 0.3);
        }

        .buy-btn:hover {
          background: #e61e5d;
          transform: translateY(-5px) scale(1.05);
          box-shadow: 0 15px 25px rgba(255, 47, 112, 0.4);
        }

        .floating-cupcake {
          position: absolute;
          right: 5%;
          top: 50%;
          transform: translateY(-50%);
          width: 45%;
          max-width: 500px;
          border-radius: 30px;
          box-shadow: 0 30px 60px rgba(0,0,0,0.15);
          animation: float 6s ease-in-out infinite;
          z-index: 1;
        }

        .features {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 30px;
          padding: 80px 5%;
          background: white;
          position: relative;
        }

        .feature-card {
          background: var(--light);
          padding: 30px 40px;
          border-radius: 30px;
          font-weight: 700;
          color: var(--primary);
          font-size: 18px;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 200px;
          border: 2px solid transparent;
        }
        
        .feature-card:hover {
          transform: translateY(-10px);
          border-color: var(--secondary);
          box-shadow: 0 15px 30px rgba(255, 143, 177, 0.2);
          background: white;
        }

        .products {
          padding: 100px 5%;
          text-align: center;
          background: var(--light);
        }

        .products h2 {
          font-size: 48px;
          margin-bottom: 15px;
          color: var(--accent);
          font-weight: 800;
        }
        
        .products > p {
          color: #666;
          font-size: 18px;
          margin-bottom: 60px;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .product-card {
          background: white;
          padding: 25px;
          border-radius: 30px;
          box-shadow: 0 15px 35px rgba(0,0,0,0.05);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
        }

        .product-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(255,143,177,0.1), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 1;
          pointer-events: none;
        }

        .product-card:hover {
          transform: translateY(-15px);
          box-shadow: 0 25px 45px rgba(255, 47, 112, 0.15);
        }

        .product-card:hover::before {
          opacity: 1;
        }

        .product-card img {
          width: 100%;
          border-radius: 20px;
          aspect-ratio: 1/1;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .product-card:hover img {
          transform: scale(1.05);
        }

        .product-info {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .product-card h3 {
          margin: 20px 0 10px;
          color: var(--dark);
          font-size: 22px;
          font-weight: 700;
        }
        
        .price {
          color: var(--accent);
          font-weight: 800;
          font-size: 20px;
          margin-bottom: 20px;
        }

        .add-cart-btn {
          margin-top: auto;
          display: block;
          width: 100%;
          padding: 15px;
          text-decoration: none;
          background: white;
          color: var(--accent);
          border: 2px solid var(--accent);
          border-radius: 50px;
          font-weight: 700;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .add-cart-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: var(--accent);
          transition: left 0.3s ease;
          z-index: -1;
        }

        .add-cart-btn:hover {
          color: white;
        }
        
        .add-cart-btn:hover::before {
          left: 0;
        }

        .footer {
          background: var(--dark);
          color: white;
          text-align: center;
          padding: 40px 20px;
          border-top: 5px solid var(--primary);
        }

        @keyframes float {
          0%, 100% { transform: translateY(-50%) rotate(0deg); }
          25% { transform: translateY(-55%) rotate(2deg); }
          50% { transform: translateY(-45%) rotate(-1deg); }
          75% { transform: translateY(-52%) rotate(1deg); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideDown {
          from { transform: translateY(-100%); }
          to { transform: translateY(0); }
        }

        @media (max-width: 992px) {
          .hero-content h1 { font-size: 60px; }
          .floating-cupcake { right: -10%; opacity: 0.5; }
        }

        @media (max-width: 768px) {
          .navbar { flex-direction: column; padding: 20px; gap: 20px; }
          .nav-links { flex-wrap: wrap; justify-content: center; }
          .hero { text-align: center; justify-content: center; }
          .hero-content { display: flex; flex-direction: column; align-items: center; }
          .floating-cupcake { display: none; }
          .features { padding: 40px 20px; }
          .feature-card { width: 100%; }
        }
      `}</style>
      
      <div 
        className="cursor-outer" 
        style={{ left: cursorPos.x + 'px', top: cursorPos.y + 'px' }}
      ></div>
      <div 
        className="cursor-inner"
        style={{ left: cursorPos.x + 'px', top: cursorPos.y + 'px' }}
      ></div>

      <div className="offer-bar">🎉 BUY 2 DOZEN CUPCAKES, GET 1 DOZEN FREE! USE CODE: SWEET 🎉</div>
      
      <Navbar />
      
      <section className="hero">
        <div className="hero-content">
          <h1>Sweet<br/>Delicacies</h1>
          <p>Handcrafted with love everyday. Experience the finest, freshest, and most beautiful cupcakes in Toronto.</p>
          <a href="/shop" className="buy-btn">Explore Menu</a>
        </div>
        <img src="https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=800&q=80" alt="Beautiful Cupcake" className="floating-cupcake" />
      </section>
      
      <section className="features">
        <div className="feature-card">✨ Corporate Events</div>
        <div className="feature-card">🚚 Next-Day Delivery</div>
        <div className="feature-card">💝 Custom Orders</div>
        <div className="feature-card">🧁 Gluten-Free Options</div>
      </section>
      
      <section className="products">
        <h2>Customer Favorites</h2>
        <p>Our most loved flavors, baked fresh every morning.</p>
        <div className="product-grid">
          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=600&q=80" alt="Chocolate Bliss" />
            <div className="product-info">
              <h3>Chocolate Bliss</h3>
              <div className="price">$3.50</div>
              <button className="add-cart-btn" onClick={() => addToCart({id: 'chocolate-bliss', name: 'Chocolate Bliss', price: 3.50, image: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=200&q=80'})}>Add to Cart</button>
            </div>
          </div>
          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=600&q=80" alt="Strawberry Dream" />
            <div className="product-info">
              <h3>Strawberry Dream</h3>
              <div className="price">$3.50</div>
              <button className="add-cart-btn" onClick={() => addToCart({id: 'strawberry-dream', name: 'Strawberry Dream', price: 3.50, image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=200&q=80'})}>Add to Cart</button>
            </div>
          </div>
          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1514517521153-1be72277b32f?auto=format&fit=crop&w=600&q=80" alt="Vanilla Classic" />
            <div className="product-info">
              <h3>Vanilla Classic</h3>
              <div className="price">$3.00</div>
              <button className="add-cart-btn" onClick={() => addToCart({id: 'vanilla-classic', name: 'Vanilla Classic', price: 3.00, image: 'https://images.unsplash.com/photo-1514517521153-1be72277b32f?auto=format&fit=crop&w=200&q=80'})}>Add to Cart</button>
            </div>
          </div>
          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=600&q=80" alt="Red Velvet" />
            <div className="product-info">
              <h3>Red Velvet</h3>
              <div className="price">$4.00</div>
              <button className="add-cart-btn" onClick={() => addToCart({id: 'red-velvet', name: 'Red Velvet', price: 4.00, image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=200&q=80'})}>Add to Cart</button>
            </div>
          </div>
          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=600&q=80" alt="Lemon Drop" />
            <div className="product-info">
              <h3>Lemon Drop</h3>
              <div className="price">$3.50</div>
              <button className="add-cart-btn" onClick={() => addToCart({id: 'lemon-drop', name: 'Lemon Drop', price: 3.50, image: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=200&q=80'})}>Add to Cart</button>
            </div>
          </div>
        </div>
      </section>
      
      <footer className="footer">
        <p>© 2026 Toronto Cupcakes | Made with ❤ in Toronto</p>
      </footer>
    </>
  );
}
