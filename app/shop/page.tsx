"use client";

import React from "react";
import Navbar from "../components/Navbar";
import { useCart } from "../CartContext";

export default function Shop() {
  const { addToCart } = useCart();

  return (
    <>
      <style>{`
        :root {
          --primary: #ff4f87;
          --secondary: #ff8fb1;
          --accent: #ff2f70;
          --dark: #2d3748;
          --light: #fff5f7;
        }
        *{margin:0;padding:0;box-sizing:border-box;font-family:Poppins, sans-serif}
        body{background:var(--light);color:var(--dark)}
        .offer-bar{background:var(--secondary);color:white;text-align:center;padding:12px;font-weight:600;letter-spacing:2px;font-size:14px}
        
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
          transition: color 0.3s ease;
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
        
        .products{padding:60px 5%;text-align:center}
        .products h1{font-size:48px;margin-bottom:40px;color:var(--accent);font-weight:800}
        .product-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:40px;max-width:1400px;margin:0 auto}
        .product-card{background:white;padding:25px;border-radius:30px;box-shadow:0 15px 35px rgba(0,0,0,0.05);transition:all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);display:flex;flex-direction:column;position:relative;overflow:hidden}
        .product-card:hover{transform:translateY(-15px);box-shadow:0 25px 45px rgba(255, 47, 112, 0.15)}
        .product-card img{width:100%;border-radius:20px;aspect-ratio:1/1;object-fit:cover;transition:transform 0.5s ease}
        .product-card:hover img{transform:scale(1.05)}
        .product-info{position:relative;z-index:2;display:flex;flex-direction:column;flex-grow:1}
        .product-card h3{margin:20px 0 10px;color:var(--dark);font-size:22px;font-weight:700}
        .price{color:var(--accent);font-weight:800;font-size:20px;margin-bottom:20px}
        .add-cart-btn{margin-top:auto;display:block;width:100%;padding:15px;text-decoration:none;background:white;color:var(--accent);border:2px solid var(--accent);border-radius:50px;font-weight:700;font-size:16px;cursor:pointer;transition:all 0.3s ease;position:relative;overflow:hidden}
        .add-cart-btn::before{content:'';position:absolute;top:0;left:-100%;width:100%;height:100%;background:var(--accent);transition:left 0.3s ease;z-index:-1}
        .add-cart-btn:hover{color:white}
        .add-cart-btn:hover::before{left:0}
        .footer{background:var(--dark);color:white;text-align:center;padding:40px;border-top:5px solid var(--primary);margin-top:50px}
      `}</style>

      <div className="offer-bar">🎉 BUY 2 DOZEN CUPCAKES, GET 1 DOZEN FREE! USE CODE: SWEET 🎉</div>

      <Navbar />

      <section className="products">
        <h1>All Cupcakes</h1>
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
          <div className="product-card">
            <img src="https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=600&q=80" alt="Mint Choco" />
            <div className="product-info">
              <h3>Mint Choco</h3>
              <div className="price">$4.00</div>
              <button className="add-cart-btn" onClick={() => addToCart({id: 'mint-choco', name: 'Mint Choco', price: 4.00, image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=200&q=80'})}>Add to Cart</button>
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
