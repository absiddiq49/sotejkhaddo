import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Banknote,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Phone,
  Search,
  Truck,
} from 'lucide-react';
import { BrandLogo, LeafSeparator } from './Logo';
import { toBnNumber } from '../data/products';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const BD_DISTRICTS = [
  'ঢাকা',
  'রাজশাহী',
  'চট্টগ্রাম',
  'সিলেট',
  'খুলনা',
  'বরিশাল',
  'রংপুর',
  'ময়মনসিংহ',
  'গাজীপুর',
  'নারায়ণগঞ্জ',
  'কুমিল্লা',
  'বগুড়া',
  'যশোর',
  'দিনাজপুর',
  'নোয়াখালী',
];

export default function OrderMemoPage({ items, onBack, onOrderComplete }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    district: '',
    thana: '',
  });
  const [showPolicy, setShowPolicy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [orderNumber, setOrderNumber] = useState(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalPacks = items.reduce((sum, item) => sum + item.qty, 0);
  const isFreeDelivery = subtotal >= 2600 || subtotal === 0;
  const deliveryCharge = isFreeDelivery ? 0 : form.district === 'ঢাকা' ? 60 : 100;
  const grandTotal = subtotal + deliveryCharge;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    const payload = {
      customer_name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      district: form.district.trim(),
      thana: form.thana.trim(),
      items: items.map((item) => ({
        id: item.id,
        title: item.title,
        weight: item.weight,
        price: item.price,
        qty: item.qty,
      })),
      subtotal,
      delivery_charge: deliveryCharge,
      total: grandTotal,
      status: 'pending',
    };

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('orders').insert(payload);
        if (error) throw error;
        setOrderNumber('SK-' + Math.floor(100000 + Math.random() * 900000));
      } else {
        setOrderNumber('DEMO-' + Math.floor(1000 + Math.random() * 9000));
      }
      setSubmitted(true);
      if (onOrderComplete) {
        onOrderComplete();
      }
    } catch (err) {
      setSubmitError(
        err?.message || 'অর্ডার পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="memo-page-bg">
      {/* Top Minimal Header */}
      <header className="memo-top-bar">
        <button type="button" className="memo-back-btn" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>ফিরে যান</span>
        </button>

        <BrandLogo onClick={onBack} />

        <div className="memo-cod-pill">
          <Banknote size={15} />
          <span>পণ্য হাতে পেয়ে পেমেন্ট</span>
        </div>
      </header>

      {/* Playful Script Title */}
      <div className="memo-hero-intro">
        <div className="memo-script-title">ঘরের স্বাদ, ঘরে পৌঁছে দিই</div>
        <p className="memo-hero-sub">আপনার পছন্দের খাবার এবার আপনার ঠিকানায়।</p>
      </div>

      {/* Paper-Clip Receipt Card */}
      <div className="memo-card-container">
        {/* Silver Paperclip SVG */}
        <svg
          className="memo-paperclip"
          width="36"
          height="62"
          viewBox="0 0 36 62"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M11 24V12C11 7.02944 15.0294 3 20 3C24.9706 3 29 7.02944 29 12V45C29 52.1797 23.1797 58 16 58C8.8203 58 3 52.1797 3 45V16C3 11.5817 6.58172 8 11 8C15.4183 8 19 11.5817 19 16V42"
            stroke="#A5A29E"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>

        <div className="memo-card">
          {/* Memo Card Header */}
          <div className="memo-card-header">
            <LeafSeparator />
            <div style={{ textAlign: 'center' }}>
              <h1 className="memo-card-title">অর্ডার মেমো</h1>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                সতেজ খাদ্য · রাজশাহী
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>খাতা নং</div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 20,
                  fontWeight: 700,
                  color: 'var(--accent-rose)',
                }}
              >
                ০১
              </div>
            </div>
          </div>

          <hr className="memo-thick-divider" />

          {submitted ? (
            <div style={{ padding: '42px 16px', textAlign: 'center' }}>
              <CheckCircle2
                size={52}
                color="var(--brand-green)"
                style={{ margin: '0 auto 14px' }}
              />
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 26,
                  marginBottom: 8,
                }}
              >
                অর্ডার সফলভাবে নিশ্চিত হয়েছে!
              </h2>
              <p
                style={{
                  fontSize: 14.5,
                  color: 'var(--ink-secondary)',
                  maxWidth: 420,
                  margin: '0 auto 14px',
                }}
              >
                ধন্যবাদ <strong>{form.name}</strong>। সতেজ খাদ্য টিম শীঘ্রই{' '}
                <strong>{form.phone}</strong> নম্বরে কল করে আপনার অর্ডারটি কনফার্ম
                করবে।
              </p>
              {orderNumber && (
                <div
                  style={{
                    display: 'inline-block',
                    marginBottom: 22,
                    padding: '6px 14px',
                    borderRadius: 999,
                    background: '#F6F0E6',
                    fontSize: 12.5,
                    fontFamily: 'var(--font-en)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  Order Ref: <strong>{orderNumber}</strong>
                </div>
              )}
              <div>
                <button type="button" className="btn-primary" onClick={onBack}>
                  হোম পেজে ফিরে যান
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Ordered Items Box */}
              <div className="memo-items-box">
                <div className="memo-items-box-top">
                  <span>আপনার পছন্দের খাবার</span>
                  <span>{toBnNumber(totalPacks)} প্যাক</span>
                </div>

                {items.map((item) => (
                  <div key={item.id} className="memo-item-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{
                          width: 48,
                          height: 48,
                          objectFit: 'contain',
                          borderRadius: 8,
                          background: '#fff',
                          padding: 3,
                        }}
                      />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14.5 }}>
                          {item.title} | {item.subtitle}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                          {item.weight} · {toBnNumber(item.qty)} প্যাক
                        </div>
                      </div>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>
                      ৳{toBnNumber(item.price * item.qty)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Form Fields */}
              <div className="memo-form-grid-2">
                <label className="memo-field">
                  <span className="memo-label">
                    আপনার নাম <small>Full name</small>
                  </span>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="আপনার সম্পূর্ণ নাম লিখুন"
                    className="memo-input"
                  />
                </label>

                <label className="memo-field">
                  <span className="memo-label">
                    মোবাইল নম্বর <small>Phone number</small>
                  </span>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="01XXXXXXXXX"
                    className="memo-input"
                  />
                  <span className="memo-helper">এই নম্বরেই অর্ডার কনফার্ম করব।</span>
                </label>
              </div>

              <label className="memo-field" style={{ marginTop: 16 }}>
                <span className="memo-label">
                  সম্পূর্ণ ঠিকানা <small>Delivery address</small>
                </span>
                <textarea
                  required
                  rows={3}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="বাড়ি / হোল্ডিং, রাস্তা, এলাকা"
                  className="memo-input"
                  style={{ resize: 'vertical' }}
                />
              </label>

              <div className="memo-form-grid-2" style={{ marginTop: 16 }}>
                <label className="memo-field">
                  <span className="memo-label">
                    জেলা <small>District</small>
                  </span>
                  <div className="memo-input-icon-wrap">
                    <input
                      required
                      list="bd-districts"
                      value={form.district}
                      onChange={(e) =>
                        setForm({ ...form, district: e.target.value })
                      }
                      placeholder="জেলা খুঁজুন"
                      className="memo-input"
                    />
                    <Search size={15} className="memo-input-icon" />
                    <datalist id="bd-districts">
                      {BD_DISTRICTS.map((d) => (
                        <option key={d} value={d} />
                      ))}
                    </datalist>
                  </div>
                </label>

                <label className="memo-field">
                  <span className="memo-label">
                    থানা / উপজেলা <small>Thana</small>
                  </span>
                  <div className="memo-input-icon-wrap">
                    <input
                      required
                      type="text"
                      value={form.thana}
                      onChange={(e) => setForm({ ...form, thana: e.target.value })}
                      placeholder="থানা খুঁজুন"
                      className="memo-input"
                    />
                    <Search size={15} className="memo-input-icon" />
                  </div>
                </label>
              </div>

              {/* COD Info + Tilted Pink Rubber Stamp */}
              <div className="memo-cod-stamp-row">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Banknote size={18} color="var(--ink-primary)" />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>
                        ক্যাশ অন ডেলিভারি
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                        পণ্য হাতে পেয়ে টাকা দেবেন। এখন কোনো পেমেন্ট নয়।
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      marginTop: 14,
                      fontSize: 12.5,
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <Truck size={15} />
                    <span>ঢাকায় ১–২ দিন · ঢাকার বাইরে ২–৩ দিন</span>
                  </div>
                </div>

                <div className="memo-pink-stamp" aria-hidden="true">
                  <span>আগে অর্ডার</span>
                  <strong>পরে পেমেন্ট</strong>
                  <small>ক্যাশ অন ডেলিভারি</small>
                </div>
              </div>

              <hr className="memo-thin-divider" />

              {/* Totals */}
              <div className="memo-totals">
                <div className="memo-total-line">
                  <span>পণ্যের দাম</span>
                  <span>৳{toBnNumber(subtotal)}</span>
                </div>
                <div className="memo-total-line">
                  <span>ডেলিভারি চার্জ</span>
                  <span>
                    {deliveryCharge === 0
                      ? 'ফ্রি'
                      : `৳${toBnNumber(deliveryCharge)}`}
                  </span>
                </div>

                <hr className="memo-thin-divider" />

                <div className="memo-grand-total-row">
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 700 }}>সর্বমোট</div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                      হাতে পেয়ে পরিশোধ করবেন
                    </div>
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 800 }}>
                    ৳{toBnNumber(grandTotal)}
                  </div>
                </div>
              </div>

              {submitError && (
                <div
                  style={{
                    marginBottom: 14,
                    padding: '10px 14px',
                    borderRadius: 8,
                    background: '#FCEBED',
                    color: '#A11D3B',
                    fontSize: 13,
                    textAlign: 'center',
                  }}
                >
                  {submitError}
                </div>
              )}

              {/* Golden Submit Button */}
              <button
                type="submit"
                className="memo-submit-btn"
                disabled={submitting}
                style={{ opacity: submitting ? 0.7 : 1 }}
              >
                <span>
                  {submitting ? 'অর্ডার সংরক্ষণ হচ্ছে...' : 'অর্ডার নিশ্চিত করুন'}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  ৳{toBnNumber(grandTotal)} <ArrowUpRight size={17} />
                </span>
              </button>

              <p className="memo-terms-note">
                কনফার্ম করতে আমরা আপনাকে ফোন করব।
                <br />
                অর্ডার করে আপনি আমাদের শর্তাবলি ও রিটার্ন নীতিমালা মেনে নিচ্ছেন।
              </p>

              <div style={{ textAlign: 'center', marginTop: 12 }}>
                <button
                  type="button"
                  onClick={() => setShowPolicy(!showPolicy)}
                  style={{
                    fontSize: 12.5,
                    color: 'var(--ink-secondary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <span>ডেলিভারি ও ফেরত নীতি</span>
                  <ChevronDown size={14} />
                </button>
                {showPolicy && (
                  <p
                    style={{
                      marginTop: 8,
                      fontSize: 12,
                      color: 'var(--ink-muted)',
                      maxWidth: 460,
                      marginInline: 'auto',
                    }}
                  >
                    পণ্য হাতে পাওয়ার পর কোনো সমস্যা থাকলে ২৪ ঘণ্টার মধ্যে আমাদের
                    জানালে বিনামূল্যে পরিবর্তন বা রিফান্ড করা হবে।
                  </p>
                )}
              </div>
            </form>
          )}

          {/* Bottom Signature */}
          <div className="memo-card-footer">
            <div>
              <span style={{ fontSize: 11, color: 'var(--ink-muted)', marginRight: 8 }}>
                বিশ্বাসের সাথে
              </span>
              <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 17 }}>
                সতেজ খাদ্য
              </strong>
            </div>
            <LeafSeparator />
          </div>
        </div>
      </div>

      {/* Help Footer Below Memo */}
      <div className="memo-help-footer">
        <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginBottom: 10 }}>
          অর্ডার করতে সমস্যা হচ্ছে?
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 20,
            flexWrap: 'wrap',
            fontSize: 13.5,
            fontWeight: 500,
          }}
        >
          <a
            href="tel:+8801700000000"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Phone size={14} /> ফোনে অর্ডার - ০১৭০০-০০০০০০
          </a>
          <a
            href="https://wa.me/8801700000000"
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: '#169C46',
            }}
          >
            <MessageCircle size={14} /> হোয়াটসঅ্যাপে অর্ডার
          </a>
        </div>
        <div style={{ marginTop: 12, fontSize: 11.5, color: 'var(--ink-muted)' }}>
          সতেজ খাদ্য · রাজশাহী, বাংলাদেশ
        </div>
      </div>
    </div>
  );
}
