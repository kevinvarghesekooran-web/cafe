'use client';

import { useState } from 'react';
import { ThemeMode } from '@/lib/types';

interface NavbarProps {
  totalItems: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

// Navigation bar component (corresponding to temp/index.html header + temp/js/navbar.js + badge.js)
export default function Navbar({ totalItems, theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container nav-container">
        <a href="#top" className="logo">
          Bean &amp; <span>Bloom</span>
        </a>
        <nav className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          <a href="#menu" onClick={handleLinkClick}>
            Menu
          </a>
          <button
            type="button"
            className="theme-toggle"
            id="themeToggle"
            aria-label="Switch light or dark theme"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={onToggleTheme}
          >
            &#9728;
          </button>
          <a href="#cart" className="cart-link" onClick={handleLinkClick}>
            <span aria-hidden="true">&#128717;</span> Cart{' '}
            <span id="cartCount" className="cart-badge">
              {totalItems}
            </span>
          </a>
        </nav>
        <button
          type="button"
          className="menu-toggle"
          id="menuToggle"
          aria-label="Toggle Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          &#9776;
        </button>
      </div>
    </header>
  );
}
