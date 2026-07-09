/*
VISUAL LAYOUT MOCKUP (WIREFRAME)
==================================

HOME PAGE
-------------------------------------------------
|  [HEADER: Logo | Nav Links | Search | Cart ]   |
-------------------------------------------------
|                HERO BANNER                     |
|   Cute pets photo + tagline + Shop Now button  |
-------------------------------------------------
|  Quick Shop Categories (Dog | Cat | Bird...)   |
-------------------------------------------------
|      Featured Products (Carousel/Grid)          |
-------------------------------------------------
|      Testimonials Slider                        |
-------------------------------------------------
|      Newsletter Signup Section                  |
-------------------------------------------------
|                    FOOTER                       |
-------------------------------------------------

SHOP PAGE
-------------------------------------------------
| Sidebar Filters | Product Grid (cards)          |
-------------------------------------------------

PRODUCT DETAIL PAGE
-------------------------------------------------
| Large Image | Title | Price | Reviews | Stock   |
| Add to Cart + Wishlist                          |
| Related Products                                |
-------------------------------------------------

ABOUT / CONTACT / BLOG — similar clean layout

*/

import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";

export default function App() {
  return (
    <Router>
      <div className="font-nunito bg-white min-h-screen text-gray-800">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

function Header() {
  return (
    <header className="flex items-center justify-between p-4 shadow-sm bg-teal-50">
      <Link to="/" className="text-2xl font-bold text-teal-700">Pawfect Finds</Link>

      <nav className="flex gap-6 text-gray-700">
        <Link to="/shop">Shop</Link>
        <Link to="/about">About</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="flex gap-4 items-center">
        <input placeholder="Search pets & products..." className="border rounded px-2 py-1" />
        <button className="relative">
          <span className="text-2xl">🛒</span>
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-20 p-6 bg-gray-100 text-center text-gray-600">
      <p>© {new Date().getFullYear()} Pawfect Finds — All Rights Reserved</p>
      <div className="flex justify-center gap-4 mt-2 text-xl">
        <span>🐾</span><span>🐶</span><span>🐱</span>
      </div>
    </footer>
  );
}

/*
New pages (Home, Shop, Product, etc.) will be added next.
Tell me if you want product data inserted automatically or will provide your own.
*/
