import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { LeafSeparator } from './Logo';
import { PRODUCTS, toBnNumber } from '../data/products';

export default function ProductDetailPage({
  product,
  recentlyViewed,
  onBackHome,
  onSelectProduct,
  onAddToCart,
  onOrderNow,
}) {
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'delivery'

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : null;

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 8);
  const recentList = recentlyViewed.filter((p) => p.id !== product.id).slice(0, 4);

  const categoryLabel = product.category === 'homemade' ? 'হোমমেড' : 'গুড়';

  return (
    <div className="pdp-wrapper">
      {/* Breadcrumb */}
      <div className="pdp-breadcrumb">
        <button onClick={onBackHome} className="pdp-crumb-link">
          হোম
        </button>
        <ChevronRight size={13} />
        <button onClick={onBackHome} className="pdp-crumb-link">
          {categoryLabel}
        </button>
        <ChevronRight size={13} />
        <span style={{ color: 'var(--ink-primary)', fontWeight: 500 }}>
          {product.title}
        </span>
      </div>

      {/* Main 2-Column Product Hero */}
      <section className="pdp-hero">
        {/* Left: Product Image Card with Discount Pill & Tilted Stamp */}
        <div className="pdp-image-card">
          {discountPct && (
            <span className="pdp-discount-pill">-{toBnNumber(discountPct)}%</span>
          )}

          <div className="pdp-cod-stamp" aria-hidden="true">
            <span>আগে পণ্য</span>
            <strong>পরে পেমেন্ট</strong>
            <small>ক্যাশ অন ডেলিভারি</small>
          </div>

          <img src={product.image} alt={product.title} className="pdp-main-img" />
        </div>

        {/* Right: Product Info & Actions */}
        <div className="pdp-info-col">
          <h1 className="pdp-title">{product.title}</h1>

          <div className="pdp-price-row">
            <span className="pdp-price">৳{toBnNumber(product.price)}</span>
            {product.originalPrice && (
              <span className="pdp-original-price">
                ৳{toBnNumber(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Weight / Variant Selector */}
          <div className="pdp-variant-label">পরিমাণ</div>
          <div className="pdp-variant-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img
                src={product.image}
                alt={product.title}
                style={{
                  width: 34,
                  height: 34,
                  objectFit: 'contain',
                  borderRadius: 6,
                  background: '#fff',
                }}
              />
              <span style={{ fontWeight: 600, fontSize: 15 }}>
                {product.weight}
              </span>
            </div>
            <span style={{ fontWeight: 700, fontSize: 15 }}>
              ৳{toBnNumber(product.price)}
            </span>
          </div>

          {/* Stepper + Order Now Golden Button */}
          <div className="pdp-order-row">
            <div className="pdp-qty-stepper">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span>{toBnNumber(qty)}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              type="button"
              className="btn-golden-pill"
              onClick={() => onOrderNow(product, qty)}
            >
              <span>অর্ডার করুন</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Add to Bag Outlined Pill */}
          <button
            type="button"
            className="btn-outline-pill"
            onClick={() => onAddToCart(product, qty)}
          >
            ব্যাগে রাখুন
          </button>

          <div className="pdp-or-divider">
            <span>অথবা</span>
          </div>

          {/* Phone & WhatsApp Quick Order */}
          <div className="pdp-quick-order-grid">
            <a href="tel:+8801700000000" className="btn-espresso-pill">
              <Phone size={15} />
              <span>ফোনে অর্ডার</span>
            </a>
            <a
              href={`https://wa.me/8801700000000?text=${encodeURIComponent(
                `হ্যালো সতেজ খাদ্য, আমি "${product.title}" (${product.weight}) × ${qty} অর্ডার করতে চাই।`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp-pill"
            >
              <MessageCircle size={15} />
              <span>হোয়াটসঅ্যাপে অর্ডার</span>
            </a>
          </div>
        </div>
      </section>

      {/* বিস্তারিত জেনে নিন + Lined Notebook Card with Red Push-Pin */}
      <section className="pdp-details-section">
        <div className="pdp-details-header">
          <h2 className="pdp-details-heading">
            বিস্তারিত <span className="script-inline">জেনে নিন</span>
          </h2>

          <div className="pdp-tabs">
            <button
              type="button"
              className={`filter-pill ${activeTab === 'details' ? 'active' : ''}`}
              onClick={() => setActiveTab('details')}
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              বিবরণ
            </button>
            <button
              type="button"
              className={`filter-pill ${activeTab === 'delivery' ? 'active' : ''}`}
              onClick={() => setActiveTab('delivery')}
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              ডেলিভারি ও পেমেন্ট
            </button>
          </div>
        </div>

        <div className="notebook-card">
          <div className="notebook-pin" aria-hidden="true" />
          <div className="notebook-header">
            <LeafSeparator />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 700 }}>
                {activeTab === 'details' ? 'বিবরণ' : 'ডেলিভারি ও পেমেন্ট'}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                {product.title}
              </div>
            </div>
            <div style={{ textAlign: 'right', fontSize: 11, color: 'var(--ink-muted)' }}>
              <div>নং: ০১</div>
              <div>পৃষ্ঠা: ০১</div>
            </div>
          </div>

          <div className="notebook-ruled-body">
            {activeTab === 'details' ? (
              <>
                <p>{product.description}</p>
                <p style={{ marginTop: 12 }}>
                  <strong>উপাদান ও মান:</strong> শতভাগ প্রাকৃতিক ও খাঁটি উপাদানে তৈরি। কোনো কৃত্রিম রং, চিনি বা কেমিক্যাল প্রিজারভেটিভ নেই। সরাসরি রাজশাহী থেকে সংগ্রহ করে স্বাস্থ্যসম্মতভাবে প্যাকেটজাত করা হয়।
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>ডেলিভারি সময়:</strong> ঢাকার ভেতরে ১–২ কর্মদিবস এবং ঢাকার বাইরে সারা দেশে ২–৩ কর্মদিবসে হোম ডেলিভারি।
                </p>
                <p style={{ marginTop: 12 }}>
                  <strong>পেমেন্ট পদ্ধতি:</strong> সম্পূর্ণ ক্যাশ অন ডেলিভারি—পণ্য হাতে পেয়ে দেখে তারপর মূল্য পরিশোধ করবেন। ৳২,৬০০+ অর্ডারে ডেলিভারি চার্জ সম্পূর্ণ ফ্রি!
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Golden Yellow Marquee Strip */}
      <div className="golden-marquee-band">
        <div className="marquee-track">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div className="golden-marquee-item" key={idx}>
              <span>• ক্যাশ অন ডেলিভারি</span>
              <span>• সারাদেশে ডেলিভারি</span>
              <span>• ৳২৬০০+ অর্ডারে ফ্রি ডেলিভারি</span>
              <span>• রাজশাহী থেকে সরাসরি</span>
              <span>• সতেজ খাদ্য</span>
            </div>
          ))}
        </div>
      </div>

      {/* আরও দেখুন (More Products) */}
      <section>
        <div className="section-header-band">
          <div className="section-header-main">
            <h2 className="section-title">
              আরও <strong>দেখুন</strong>
            </h2>
          </div>
          <div className="section-header-aside">
            <button className="text-link-arrow" onClick={onBackHome}>
              সব দেখুন <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <div className="products-grid">
          {relatedProducts.map((item) => (
            <article key={item.id} className="product-card">
              <div className="product-card-top">
                <button
                  className="add-to-cart-pill"
                  onClick={() => onAddToCart(item, 1)}
                >
                  <ShoppingBag size={13} />
                  <span>Add to cart</span>
                </button>
              </div>
              <div
                className="product-img-box"
                onClick={() => onSelectProduct(item)}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div className="product-info">
                <h3
                  className="product-title"
                  onClick={() => onSelectProduct(item)}
                >
                  {item.title}
                </h3>
                <div className="product-subtitle">{item.subtitle}</div>
                <div className="product-price-row">
                  <span className="price-current">৳{toBnNumber(item.price)}</span>
                  {item.originalPrice && (
                    <span className="price-original">
                      ৳{toBnNumber(item.originalPrice)}
                    </span>
                  )}
                  <span className="product-weight">{item.weight}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* সম্প্রতি দেখা (Recently Viewed) */}
      {recentList.length > 0 && (
        <section>
          <div className="section-header-band">
            <div className="section-header-main">
              <h2 className="section-title">
                সম্প্রতি <strong>দেখা</strong>
              </h2>
            </div>
            <div className="section-header-aside">আপনার দেখা পণ্য</div>
          </div>

          <div className="products-grid">
            {recentList.map((item) => (
              <article key={item.id} className="product-card">
                <div className="product-card-top">
                  <button
                    className="add-to-cart-pill"
                    onClick={() => onAddToCart(item, 1)}
                  >
                    <ShoppingBag size={13} />
                    <span>Add to cart</span>
                  </button>
                </div>
                <div
                  className="product-img-box"
                  onClick={() => onSelectProduct(item)}
                >
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="product-info">
                  <h3
                    className="product-title"
                    onClick={() => onSelectProduct(item)}
                  >
                    {item.title}
                  </h3>
                  <div className="product-subtitle">{item.subtitle}</div>
                  <div className="product-price-row">
                    <span className="price-current">৳{toBnNumber(item.price)}</span>
                    {item.originalPrice && (
                      <span className="price-original">
                        ৳{toBnNumber(item.originalPrice)}
                      </span>
                    )}
                    <span className="product-weight">{item.weight}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
