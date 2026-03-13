"use client";

import React from "react";
import Navbar from "../components/Navbar";
import { useCart } from "../CartContext";
import Link from "next/link";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();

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
        
        .cart-container{padding:60px 5%;max-width:900px;margin:0 auto;min-height:70vh}
        .cart-container h1{font-size:42px;color:var(--accent);margin-bottom:40px;text-align:center;font-weight:800}
        .cart-items{background:white;padding:40px;border-radius:30px;box-shadow:0 15px 35px rgba(0,0,0,0.05)}
        .cart-item{display:flex;justify-content:space-between;align-items:center;padding:20px 0;border-bottom:1px solid #ffe1eb}
        .cart-item:last-child{border-bottom:none}
        .item-info{display:flex;align-items:center;gap:25px}
        .item-info img{width:100px;height:100px;object-fit:cover;border-radius:20px}
        .item-details h3{color:var(--dark);margin-bottom:8px;font-size:20px}
        .quantity-controls{display:flex;align-items:center;gap:15px;margin-top:10px}
        .quantity-btn{background:#f0f0f0;border:none;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:16px;font-weight:bold;color:var(--dark);display:flex;align-items:center;justify-content:center}
        .quantity-btn:hover{background:#e0e0e0}
        .remove-btn{color:#ff4d4f;background:none;border:none;cursor:pointer;font-size:14px;margin-left:15px;text-decoration:underline}
        .item-price{font-weight:800;color:var(--accent);font-size:22px}
        .checkout-btn{display:block;width:100%;margin-top:40px;background:var(--accent);color:white;padding:18px;border-radius:50px;border:none;font-size:20px;font-weight:800;cursor:pointer;text-align:center;text-decoration:none;transition:all 0.3s ease;box-shadow:0 10px 20px rgba(255, 47, 112, 0.2)}
        .checkout-btn:hover{background:#e61e5d;transform:translateY(-3px);box-shadow:0 15px 25px rgba(255, 47, 112, 0.3)}
        .checkout-btn:disabled{background:#ccc;cursor:not-allowed;transform:none;box-shadow:none}
        .total-row{display:flex;justify-content:space-between;margin-top:30px;padding-top:20px;border-top:2px dashed #ffe1eb;font-weight:900;font-size:28px;color:var(--dark)}
        .empty-cart{text-align:center;padding:40px 0;color:#666;font-size:18px}
        .continue-shopping{display:inline-block;margin-top:20px;color:var(--accent);text-decoration:none;font-weight:600;border:2px solid var(--accent);padding:10px 25px;border-radius:30px;transition:all 0.3s}
        .continue-shopping:hover{background:var(--accent);color:white}
        .footer{background:var(--dark);color:white;text-align:center;padding:40px;border-top:5px solid var(--primary);margin-top:50px}
      `}</style>

      <div className="offer-bar">🎉 BUY 2 DOZEN CUPCAKES, GET 1 DOZEN FREE! USE CODE: SWEET 🎉</div>

      <Navbar />

      <div className="cart-container">
        <h1>Your Shopping Cart</h1>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is currently empty. Time to treat yourself!</p>
              <Link href="/shop" className="continue-shopping">Explore Our Menu</Link>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="item-info">
                    <img src={item.image} alt={item.name} />
                    <div className="item-details">
                      <h3>{item.name}</h3>
                      <div className="quantity-controls">
                        <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                      </div>
                    </div>
                  </div>
                  <div className="item-price">${(item.price * item.quantity).toFixed(2)}</div>
                </div>
              ))}
              <div className="total-row">
                <span>Total:</span>
                <span style={{color: 'var(--accent)'}}>${getCartTotal().toFixed(2)}</span>
              </div>
              <button 
                onClick={(e) => { e.preventDefault(); alert('Checkout flow starting! Enjoy your cupcakes!'); }} 
                className="checkout-btn"
                disabled={cart.length === 0}
              >
                Proceed to Checkout
              </button>
            </>
          )}
        </div>
      </div>

      <footer className="footer">
        <p>© 2026 Toronto Cupcakes | Made with ❤ in Toronto</p>
      </footer>
    </>
  );
}
