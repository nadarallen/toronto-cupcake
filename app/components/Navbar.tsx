"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "../CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link href="/" className="logo" style={{ textDecoration: 'none' }}>TORONTO CUPCAKES</Link>
      <div className="nav-links">
        <Link href="/about" style={{ textDecoration: 'none' }}>About</Link>
        <Link href="/shop" style={{ textDecoration: 'none' }}>Shop</Link>
        <Link href="/contact" style={{ textDecoration: 'none' }}>Contact</Link>
        <Link href="/cart" className="cart-link" style={{ textDecoration: 'none' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          Cart {mounted && itemCount > 0 ? `(${itemCount})` : ""}
        </Link>
      </div>
    </nav>
  );
}
