import React from 'react';
import { Menu, Search, ShoppingBag } from 'lucide-react';
import { BrandLogo } from './Logo';
import { toBnNumber } from '../data/products';

export default function Header({
  cartCount,
  onOpenSearch,
  onOpenCart,
  onOpenMobileMenu,
  onSelectCategory,
}) {
  const scrollToSection = (id, category) => {
    if (category && onSelectCategory) {
      onSelectCategory(category);
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="announcement-bar">
        <span>
          <strong>৳২,৬০০+</strong> অর্ডারে ফ্রি ডেলিভারি
        </span>
        <span className="announcement-sep">·</span>
        <span>সারা দেশে ক্যাশ অন ডেলিভারি</span>
        <span className="announcement-sep">·</span>
        <span>ঢাকায় ১–২ দিনে, বাইরে ২–৩ দিনে</span>
      </div>

      {/* Sticky Header */}
      <header className="site-header">
        <div className="header-inner">
          {/* Left Nav / Mobile Menu Trigger */}
          <div>
            <button
              className="mobile-menu-trigger"
              onClick={onOpenMobileMenu}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>

            <nav className="nav-links" aria-label="Primary navigation">
              <button onClick={() => scrollToSection('best-sellers', 'all')}>
                সব পণ্য
              </button>
              <button onClick={() => scrollToSection('best-sellers', 'jaggery')}>
                খেজুরের গুড়
              </button>
              <button onClick={() => scrollToSection('best-sellers', 'homemade')}>
                হোমমেড
              </button>
              <button onClick={() => scrollToSection('our-story')}>
                আমাদের গল্প
              </button>
            </nav>
          </div>

          {/* Center Brand Logo */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <BrandLogo onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
          </div>

          {/* Right Actions */}
          <div className="header-actions">
            <button className="icon-btn" onClick={onOpenSearch} aria-label="খুঁজুন">
              <Search size={18} strokeWidth={1.75} />
              <span className="icon-btn-label">খুঁজুন</span>
            </button>

            <button className="icon-btn" onClick={onOpenCart} aria-label="ব্যাগ">
              <ShoppingBag size={18} strokeWidth={1.75} />
              <span className="icon-btn-label">ব্যাগ</span>
              {cartCount > 0 && (
                <span className="cart-badge">{toBnNumber(cartCount)}</span>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
