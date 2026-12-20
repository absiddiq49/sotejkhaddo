import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Home,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import ProductDetailPage from './components/ProductDetailPage';
import OrderMemoPage from './components/OrderMemoPage';
import { LeafSeparator } from './components/Logo';
import {
  CartDrawer,
  InfoModal,
  SearchModal,
} from './components/Modals';
import {
  CATEGORIES,
  INFO_MODAL_CONTENT,
  PRODUCTS,
  PROMISES,
  toBnNumber,
} from './data/products';

export default function App() {
  const [view, setView] = useState('home'); // 'home' | 'product' | 'order'
  const [activeProduct, setActiveProduct] = useState(null);
  const [orderItems, setOrderItems] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeInfo, setActiveInfo] = useState(null);
  const [isMuted, setIsMuted] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view, activeProduct]);

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const homemadeProducts = PRODUCTS.filter((p) => p.category === 'homemade');
  const amsottoProduct = PRODUCTS.find((p) => p.id === 'amsotto-achar');

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty }];
    });
    setToast(`${product.title} ব্যাগে যোগ করা হয়েছে`);
    setTimeout(() => setToast(null), 2400);
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const openProductPage = (product) => {
    setActiveProduct(product);
    setRecentlyViewed((prev) => {
      const without = prev.filter((p) => p.id !== product.id);
      return [product, ...without].slice(0, 6);
    });
    setView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductById = (id) => {
    const found = PRODUCTS.find((p) => p.id === id);
    if (found) openProductPage(found);
  };

  const startDirectOrder = (product, qty = 1) => {
    setOrderItems([{ ...product, qty }]);
    setView('order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startCartOrder = () => {
    if (cart.length === 0) return;
    setOrderItems(cart);
    setView('order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBestSellers = (cat) => {
    if (cat) setActiveCategory(cat);
    if (view !== 'home') {
      setView('home');
      setTimeout(() => {
        const el = document.getElementById('best-sellers');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById('best-sellers');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (view === 'order') {
    return (
      <OrderMemoPage
        items={orderItems}
        onBack={() => {
          setView(activeProduct ? 'product' : 'home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOrderComplete={() => {
          setCart([]);
        }}
      />
    );
  }

  return (
    <div className="page-shell">
      <Header
        cartCount={cartCount}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setView('home');
        }}
      />

      {view === 'product' && activeProduct ? (
        <ProductDetailPage
          product={activeProduct}
          recentlyViewed={recentlyViewed}
          onBackHome={() => {
            setView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSelectProduct={openProductPage}
          onAddToCart={addToCart}
          onOrderNow={startDirectOrder}
        />
      ) : (
        <main>
          {/* 1. Hero Section */}
          <Hero
            onOrderJaggery={() => scrollToBestSellers('jaggery')}
            onOpenProduct={openProductById}
          />

          {/* 2. Categories Section */}
          <section aria-label="আমাদের ক্যাটাগরিসমূহ">
            <div className="section-header-band">
              <div className="section-header-main">
                <h2 className="section-title">
                  আমাদের <strong>ক্যাটাগরিসমূহ</strong>
                </h2>
              </div>
              <div className="section-header-aside">যা খুঁজছেন</div>
            </div>

            <div className="categories-grid">
              {CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  className="category-cell"
                  onClick={() => scrollToBestSellers(cat.filterKey)}
                >
                  <div className="category-img-wrap">
                    <img src={cat.image} alt={cat.title} className="category-img" />
                  </div>
                  <div
                    className="category-inner-card"
                    style={{ backgroundColor: cat.bg }}
                  >
                    <div>
                      <div className="cat-num">{cat.num}</div>
                      <h3 className="cat-title">{cat.title}</h3>
                      <div className="cat-en">{cat.en}</div>
                    </div>
                    <span className="cat-arrow-btn" aria-hidden="true">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Promise Marquee */}
          <div className="marquee-band" aria-label="আমাদের প্রতিশ্রুতি">
            <div className="marquee-track">
              {[...PROMISES, ...PROMISES, ...PROMISES].map((text, idx) => (
                <div className="marquee-item" key={idx}>
                  <LeafSeparator />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Best Sellers Grid */}
          <section id="best-sellers" aria-label="সেরা বিক্রি">
            <div className="section-header-band">
              <div className="section-header-main">
                <h2 className="section-title">
                  সেরা <strong>বিক্রি</strong>
                </h2>

                <div className="filter-pills" role="tablist" aria-label="পণ্য ফিল্টার">
                  {[
                    { key: 'all', label: 'সব' },
                    { key: 'homemade', label: 'হোমমেড' },
                    { key: 'jaggery', label: 'গুড়' },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      role="tab"
                      aria-selected={activeCategory === tab.key}
                      className={`filter-pill ${
                        activeCategory === tab.key ? 'active' : ''
                      }`}
                      onClick={() => setActiveCategory(tab.key)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="section-header-aside">
                <button
                  className="text-link-arrow"
                  onClick={() => setActiveCategory('all')}
                >
                  সব পণ্য <ArrowRight size={14} />
                </button>
              </div>
            </div>

            <div className="products-grid">
              {filteredProducts.map((product) => (
                <article key={product.id} className="product-card">
                  <div className="product-card-top">
                    <button
                      className="add-to-cart-pill"
                      onClick={() => addToCart(product, 1)}
                    >
                      <ShoppingBag size={13} />
                      <span>Add to cart</span>
                    </button>
                  </div>

                  <div
                    className="product-img-box"
                    onClick={() => openProductPage(product)}
                  >
                    <img src={product.image} alt={product.title} loading="lazy" />
                  </div>

                  <div className="product-info">
                    <h3
                      className="product-title"
                      onClick={() => openProductPage(product)}
                    >
                      {product.title}
                    </h3>
                    <div className="product-subtitle">{product.subtitle}</div>
                    <div className="product-price-row">
                      <span className="price-current">
                        ৳{toBnNumber(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="price-original">
                          ৳{toBnNumber(product.originalPrice)}
                        </span>
                      )}
                      <span className="product-weight">{product.weight}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 5. Brand Story Section */}
          <section className="story-section" id="our-story">
            <div className="story-left">
              <div className="eyebrow">আমাদের গল্প</div>
              <h2 className="story-heading">
                রস থেকে <strong>পাটালী</strong>
              </h2>
              <p className="story-copy">
                শীতের ভোরে রাজশাহীর গাছিরা খেজুরের রস নামান। সেদিনই সেই রস জ্বাল দিয়ে
                আমরা গুড় আর পাটালী বানাই, যেভাবে আমাদের দাদি-নানিরা বানাতেন।
              </p>

              <div className="story-steps">
                <div className="story-step">
                  <span className="story-step-num">১</span>
                  <span>
                    <strong>ভোরে রস সংগ্রহ</strong> — রাতভর জমা হওয়া টাটকা রস, সূর্য
                    ওঠার আগেই।
                  </span>
                </div>
                <div className="story-step">
                  <span className="story-step-num">২</span>
                  <span>
                    <strong>ধীরে জ্বাল</strong> — বড় কড়াইয়ে ঘণ্টার পর ঘণ্টা, কোনো
                    চিনি বা রং ছাড়া।
                  </span>
                </div>
                <div className="story-step">
                  <span className="story-step-num">৩</span>
                  <span>
                    <strong>আপনার দরজায়</strong> — ঢাকায় ১–২ দিন, সারা দেশে ২–৩
                    দিনে।
                  </span>
                </div>
              </div>
            </div>

            <div className="story-right">
              <div className="story-reel-card">
                <img
                  src="/images/story-orchard.jpg"
                  alt="রাজশাহীর খেজুর বাগান থেকে গুড় তৈরির গল্প"
                />
                <div className="story-reel-overlay">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div className="reel-badge">
                      <span
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 999,
                          background: '#fff',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <LeafSeparator />
                      </span>
                      <span>সতেজ খাদ্য · প্রতিষ্ঠাতার কথা</span>
                    </div>
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      aria-label={isMuted ? 'শব্দ চালু করুন' : 'শব্দ বন্ধ করুন'}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 999,
                        background: 'rgba(0,0,0,0.45)',
                        color: '#fff',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                  </div>

                  <div className="reel-caption-box">
                    <div style={{ fontWeight: 600, color: '#F7C948', marginBottom: 4 }}>
                      আসলে গুড় তৈরির এই প্রসেসটা...
                    </div>
                    <div style={{ fontSize: 11.5, opacity: 0.9 }}>
                      রাজশাহীর খেজুর বাগান থেকে, খাঁটি গুড় তৈরির গল্প
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Featured Product Spotlight (Amsotto Achar) */}
          <section className="spotlight-section" aria-label="আমসত্ত্ব আচার স্পটলাইট">
            <div className="spotlight-left">
              <div className="script-eyebrow">টক-ঝাল-মিষ্টি</div>
              <div className="spotlight-sub-title">আমসত্ত্ব</div>
              <h2 className="spotlight-big-title">আচার</h2>
              <p className="spotlight-desc">
                খাঁটি আমসত্ত্বে তৈরি, মিষ্টি-টক-ঝালের দারুণ সমন্বয়।
              </p>
              <div className="spotlight-cta-row">
                <button
                  className="btn-primary"
                  onClick={() => amsottoProduct && startDirectOrder(amsottoProduct, 1)}
                >
                  <span>এখনই অর্ডার করুন</span>
                  <ArrowRight size={16} />
                </button>
                <span style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>
                  ১ কেজি <strong>৳৭০০</strong>
                </span>
              </div>
            </div>

            <div className="spotlight-right">
              <div className="price-circle-badge">
                <strong>৳৭০০</strong>
                <span>থেকে শুরু</span>
              </div>
              <img
                src="/images/mango-pickle.jpg"
                alt="আমসত্ত্ব আচার"
                className="spotlight-img"
                style={{ cursor: 'pointer' }}
                onClick={() => amsottoProduct && openProductPage(amsottoProduct)}
              />
            </div>
          </section>

          {/* 7. Homemade Showcase */}
          <section aria-label="ঘরে তৈরি">
            <div className="section-header-band">
              <div className="section-header-main">
                <h2 className="section-title">
                  ঘরে <strong>তৈরি</strong>
                </h2>
              </div>
              <div className="section-header-aside">
                <button
                  className="text-link-arrow"
                  onClick={() => scrollToBestSellers('homemade')}
                >
                  হোমমেড সব <ArrowRight size={14} />
                </button>
              </div>
            </div>

            <div className="homemade-grid">
              {homemadeProducts.map((item) => (
                <div key={item.id} className="homemade-card">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="homemade-card-img"
                    onClick={() => openProductPage(item)}
                    style={{ cursor: 'pointer' }}
                  />
                  <div>
                    <h3 className="homemade-card-title">{item.title}</h3>
                    <p className="homemade-card-desc">{item.description}</p>
                    <button
                      className="text-link-arrow"
                      onClick={() => openProductPage(item)}
                    >
                      ৳{toBnNumber(item.price)} থেকে <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      <Footer
        onSelectCategory={(cat) => {
          scrollToBestSellers(cat);
        }}
        onOpenInfo={(key) => setActiveInfo(INFO_MODAL_CONTENT[key])}
      />

      {/* Mobile Floating Bottom Dock */}
      <nav className="mobile-bottom-dock" aria-label="Mobile navigation">
        <button
          className="dock-item"
          onClick={() => {
            setView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <Home size={18} />
          <span>হোম</span>
        </button>
        <button className="dock-item" onClick={() => setIsMobileMenuOpen(true)}>
          <Menu size={18} />
          <span>মেনু</span>
        </button>
        <a
          href="tel:+8801700000000"
          className="dock-center-btn"
          aria-label="ফোন বা হোয়াটসঅ্যাপে অর্ডার"
        >
          <Phone size={18} />
        </a>
        <button className="dock-item" onClick={() => setIsSearchOpen(true)}>
          <Search size={18} />
          <span>খুঁজুন</span>
        </button>
        <button className="dock-item" onClick={() => setIsCartOpen(true)}>
          <ShoppingBag size={18} />
          <span>ব্যাগ ({toBnNumber(cartCount)})</span>
        </button>
      </nav>

      {/* Mobile Slide-Over Menu */}
      {isMobileMenuOpen && (
        <div
          className="drawer-backdrop"
          style={{ justifyContent: 'flex-start' }}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="cart-drawer"
            style={{
              maxWidth: 300,
              borderLeft: 'none',
              borderRight: '1px solid var(--border-hairline)',
              padding: 24,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 28,
              }}
            >
              <strong style={{ fontSize: 18 }}>সতেজ খাদ্য</strong>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontSize: 16 }}>
              <button
                style={{ textAlign: 'left' }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  scrollToBestSellers('all');
                }}
              >
                সব পণ্য
              </button>
              <button
                style={{ textAlign: 'left' }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  scrollToBestSellers('jaggery');
                }}
              >
                খেজুরের গুড়
              </button>
              <button
                style={{ textAlign: 'left' }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  scrollToBestSellers('homemade');
                }}
              >
                হোমমেড
              </button>
              <a
                href="#our-story"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setView('home');
                }}
              >
                আমাদের গল্প
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Modals & Drawers */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={openProductPage}
        onAddToCart={(p) => addToCart(p, 1)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        onClearCart={() => setCart([])}
        onProceedToOrderMemo={startCartOrder}
      />

      <InfoModal info={activeInfo} onClose={() => setActiveInfo(null)} />

      {/* Toast Notification */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 70,
            background: 'var(--ink-primary)',
            color: '#fff',
            padding: '12px 20px',
            borderRadius: 8,
            fontSize: 13.5,
            boxShadow: '0 12px 28px rgba(0,0,0,0.2)',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
