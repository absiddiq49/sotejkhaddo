import React, { useState } from 'react';
import { X, Search, ShoppingBag, Plus, Minus, Trash2, CheckCircle2, ArrowRight } from 'lucide-react';
import { POPULAR_SEARCHES, PRODUCTS, toBnNumber } from '../data/products';

export function SearchModal({ isOpen, onClose, onSelectProduct, onAddToCart }) {
  const [query, setQuery] = useState('');

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="overlay-backdrop" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            borderBottom: '1px solid var(--border-hairline)',
            paddingBottom: 14,
          }}
        >
          <Search size={18} color="var(--ink-muted)" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products (যেমন: ঝোলা গুড়, পাটালি, আচার...)"
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: 15,
              color: 'var(--ink-primary)',
              fontFamily: 'var(--font-sans)',
            }}
          />
          <button onClick={onClose} aria-label="Close search" style={{ padding: 4 }}>
            <X size={20} />
          </button>
        </div>

        {!query.trim() ? (
          <div style={{ marginTop: 18 }}>
            <div
              style={{
                fontFamily: 'var(--font-en)',
                fontSize: 11,
                letterSpacing: '0.1em',
                color: 'var(--ink-muted)',
                marginBottom: 12,
              }}
            >
              POPULAR SEARCHES
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 999,
                    border: '1px solid var(--border-hairline)',
                    fontSize: 13,
                    background: '#fff',
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ marginTop: 16, maxHeight: 360, overflowY: 'auto' }}>
            {filtered.length === 0 ? (
              <p style={{ color: 'var(--ink-muted)', fontSize: 14, padding: '20px 0' }}>
                “{query}” এর জন্য কোনো পণ্য পাওয়া যায়নি।
              </p>
            ) : (
              filtered.map((p) => (
                <div
                  key={p.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '10px 0',
                    borderBottom: '1px solid var(--border-hairline)',
                  }}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    style={{ width: 52, height: 52, objectFit: 'contain', cursor: 'pointer' }}
                    onClick={() => {
                      onSelectProduct(p);
                      onClose();
                    }}
                  />
                  <div
                    style={{ flex: 1, cursor: 'pointer' }}
                    onClick={() => {
                      onSelectProduct(p);
                      onClose();
                    }}
                  >
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{p.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                      ৳{toBnNumber(p.price)} · {p.weight}
                    </div>
                  </div>
                  <button
                    className="add-to-cart-pill"
                    onClick={() => onAddToCart(p)}
                  >
                    <Plus size={14} /> Add
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  onClearCart,
  onProceedToOrderMemo,
}) {
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' });

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const freeShippingThreshold = 2600;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const deliveryFee = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 80;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
    }, 300);
  };

  const resetAndClose = () => {
    setCheckoutMode(false);
    setOrderPlaced(false);
    onClose();
  };

  return (
    <div className="drawer-backdrop" onClick={resetAndClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()} aria-label="Shopping Bag">
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--border-hairline)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingBag size={18} />
            <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 16 }}>
              Bag ({toBnNumber(cart.reduce((s, i) => s + i.qty, 0))})
            </span>
          </div>
          <button onClick={resetAndClose} aria-label="Close bag" style={{ padding: 4 }}>
            <X size={20} />
          </button>
        </div>

        {orderPlaced ? (
          <div
            style={{
              flex: 1,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: 14,
            }}
          >
            <CheckCircle2 size={48} color="var(--brand-green)" />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24 }}>
              অর্ডার সফলভাবে গৃহীত হয়েছে!
            </h3>
            <p style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>
              ধন্যবাদ {customer.name || 'প্রিয় গ্রাহক'}। সতেজ খাদ্য টিম শীঘ্রই আপনার{' '}
              <strong>{customer.phone}</strong> নম্বরে যোগাযোগ করবে।
            </p>
            <button className="btn-primary" onClick={resetAndClose} style={{ marginTop: 10 }}>
              কেনাকাটা চালিয়ে যান
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div
            style={{
              flex: 1,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: 10,
            }}
          >
            <ShoppingBag size={36} color="var(--ink-muted)" strokeWidth={1.25} />
            <h3 style={{ fontFamily: 'var(--font-en)', fontSize: 18, fontWeight: 600, marginTop: 8 }}>
              Your bag is empty
            </h3>
            <p style={{ fontSize: 14, color: 'var(--ink-secondary)', marginBottom: 14 }}>
              শীতের খাঁটি খেজুরের গুড় ও হোমমেড খাবার এখানে যোগ করুন।
            </p>
            <button className="btn-primary" onClick={resetAndClose}>
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            {/* Free delivery progress */}
            <div
              style={{
                padding: '12px 24px',
                background: '#F4ECE3',
                fontSize: 12.5,
                color: 'var(--ink-primary)',
                borderBottom: '1px solid var(--border-hairline)',
              }}
            >
              {remaining > 0 ? (
                <>
                  আরো <strong>৳{toBnNumber(remaining)}</strong> যোগ করলে পাচ্ছেন{' '}
                  <strong>ফ্রি ডেলিভারি</strong>!
                </>
              ) : (
                <strong>অভিনন্দন! আপনার অর্ডারে ডেলিভারি চার্জ ফ্রি।</strong>
              )}
            </div>

            {!checkoutMode ? (
              <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
                {cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '64px 1fr',
                      gap: 14,
                      padding: '14px 0',
                      borderBottom: '1px solid var(--border-hairline)',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: 64,
                        height: 64,
                        objectFit: 'contain',
                        background: '#fff',
                        borderRadius: 6,
                        padding: 4,
                      }}
                    />
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <span style={{ fontWeight: 600, fontSize: 15 }}>{item.title}</span>
                        <button
                          onClick={() => onRemove(item.id)}
                          aria-label="Remove item"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 2 }}>
                        {item.weight} · ৳{toBnNumber(item.price)}
                      </div>
                      <div
                        style={{
                          marginTop: 10,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            border: '1px solid var(--border-hairline)',
                            borderRadius: 999,
                            background: '#fff',
                          }}
                        >
                          <button
                            onClick={() => onUpdateQty(item.id, -1)}
                            style={{ padding: '4px 10px' }}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>
                          <span style={{ fontSize: 13, minWidth: 20, textAlign: 'center' }}>
                            {toBnNumber(item.qty)}
                          </span>
                          <button
                            onClick={() => onUpdateQty(item.id, 1)}
                            style={{ padding: '4px 10px' }}
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <span style={{ fontWeight: 700, fontSize: 14 }}>
                          ৳{toBnNumber(item.price * item.qty)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <form
                id="checkout-form"
                onSubmit={handlePlaceOrder}
                style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <div style={{ fontSize: 15, fontWeight: 600 }}>ডেলিভারি তথ্য দিন (ক্যাশ অন ডেলিভারি)</div>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                  আপনার নাম *
                  <input
                    required
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    placeholder="যেমন: তানভীর আহমেদ"
                    style={{
                      padding: '10px 12px',
                      border: '1px solid var(--border-hairline)',
                      borderRadius: 6,
                      background: '#fff',
                    }}
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                  মোবাইল নম্বর *
                  <input
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="01XXXXXXXXX"
                    style={{
                      padding: '10px 12px',
                      border: '1px solid var(--border-hairline)',
                      borderRadius: 6,
                      background: '#fff',
                    }}
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                  সম্পূর্ণ ঠিকানা *
                  <textarea
                    required
                    rows={3}
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    placeholder="বাসা/রোড, এলাকা, জেলা"
                    style={{
                      padding: '10px 12px',
                      border: '1px solid var(--border-hairline)',
                      borderRadius: 6,
                      background: '#fff',
                      fontFamily: 'inherit',
                    }}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => setCheckoutMode(false)}
                  style={{ fontSize: 13, color: 'var(--ink-secondary)', textDecoration: 'underline', alignSelf: 'flex-start' }}
                >
                  ← ব্যাগে ফিরে যান
                </button>
              </form>
            )}

            {/* Footer Totals */}
            <div
              style={{
                padding: '18px 24px 24px',
                borderTop: '1px solid var(--border-hairline)',
                background: '#fff',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--ink-secondary)', marginBottom: 6 }}>
                <span>সাবটোটাল</span>
                <span>৳{toBnNumber(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--ink-secondary)', marginBottom: 10 }}>
                <span>ডেলিভারি চার্জ</span>
                <span>{deliveryFee === 0 ? 'ফ্রি' : `৳${toBnNumber(deliveryFee)}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 700, marginBottom: 16 }}>
                <span>সর্বমোট</span>
                <span>৳{toBnNumber(total)}</span>
              </div>

              {!checkoutMode ? (
                <button
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => {
                    if (onProceedToOrderMemo) {
                      onClose();
                      onProceedToOrderMemo();
                    } else {
                      setCheckoutMode(true);
                    }
                  }}
                >
                  <span>অর্ডার কনফার্ম করুন</span>
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  type="submit"
                  form="checkout-form"
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <span>ক্যাশ অন ডেলিভারি অর্ডার দিন</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export function ProductDetailModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="overlay-backdrop" onClick={onClose}>
      <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={onClose} aria-label="Close" style={{ padding: 4 }}>
            <X size={22} />
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 28,
            alignItems: 'center',
          }}
        >
          <div
            style={{
              background: '#fff',
              borderRadius: 10,
              padding: 20,
              display: 'flex',
              justifyContent: 'center',
              border: '1px solid var(--border-hairline)',
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{ maxHeight: 300, objectFit: 'contain' }}
            />
          </div>

          <div>
            <div
              style={{
                fontFamily: 'var(--font-en)',
                fontSize: 11,
                letterSpacing: '0.12em',
                color: 'var(--ink-muted)',
                marginBottom: 6,
              }}
            >
              {product.subtitle}
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 600 }}>
              {product.title}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '12px 0 18px' }}>
              <span style={{ fontSize: 22, fontWeight: 700 }}>৳{toBnNumber(product.price)}</span>
              {product.originalPrice && (
                <span style={{ textDecoration: 'line-through', color: 'var(--ink-muted)' }}>
                  ৳{toBnNumber(product.originalPrice)}
                </span>
              )}
              <span
                style={{
                  fontSize: 13,
                  background: '#F4ECE3',
                  padding: '3px 10px',
                  borderRadius: 999,
                }}
              >
                {product.weight}
              </span>
            </div>

            <p style={{ fontSize: 15, color: 'var(--ink-secondary)', lineHeight: 1.75, marginBottom: 24 }}>
              {product.description}
            </p>

            <button
              className="btn-primary"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
            >
              <ShoppingBag size={16} />
              <span>ব্যাগে যোগ করুন</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function InfoModal({ info, onClose }) {
  if (!info) return null;
  return (
    <div className="overlay-backdrop" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22 }}>{info.title}</h3>
          <button onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <p style={{ fontSize: 15, color: 'var(--ink-secondary)', lineHeight: 1.75 }}>{info.body}</p>
      </div>
    </div>
  );
}
