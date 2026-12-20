import React from 'react';
import { ArrowRight } from 'lucide-react';
import { OversizedWordmark } from './Logo';

export default function Footer({ onSelectCategory, onOpenInfo }) {
  const scrollToBestSellers = (category) => {
    if (onSelectCategory) onSelectCategory(category);
    const el = document.getElementById('best-sellers');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer>
      {/* Top Tier */}
      <div className="footer-top">
        <div className="footer-tagline-col">
          <h2 className="footer-tagline">
            প্রকৃতির স্বাদ, <strong>যত্নের সঙ্গে</strong> পৌঁছে দিই আপনার ঘরে।
          </h2>
          <p className="footer-subcopy">
            সাধ্যের মধ্যে সেরা মানের পণ্য আপনার ও আপনার পরিবারের জন্য, যা আমরা পাঠাই একদম মাঠ পর্যায় থেকে।
          </p>
        </div>

        <div className="footer-contact-col">
          <div className="footer-col-label">কথা বলুন</div>

          <a href="https://wa.me/8801700000000" target="_blank" rel="noreferrer" className="contact-row">
            <span className="contact-row-label">হোয়াটসঅ্যাপ</span>
            <span className="contact-row-val">০১৭০০-০০০০০০</span>
            <ArrowRight size={15} />
          </a>

          <a href="tel:+8801700000000" className="contact-row">
            <span className="contact-row-label">কল করুন</span>
            <span className="contact-row-val">০১৭০০-০০০০০০</span>
            <ArrowRight size={15} />
          </a>

          <a href="mailto:hello@sotejkhaddo.com" className="contact-row">
            <span className="contact-row-label">ইমেইল</span>
            <span className="contact-row-val">hello@sotejkhaddo.com</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </div>

      {/* Middle Tier */}
      <div className="footer-links-tier">
        <div className="footer-link-col">
          <div className="footer-col-label">কেনাকাটা</div>
          <ul className="footer-link-list">
            <li>
              <button onClick={() => scrollToBestSellers('all')}>ফ্রেশ আম (শীঘ্রই)</button>
            </li>
            <li>
              <button onClick={() => scrollToBestSellers('homemade')}>হোমমেড</button>
            </li>
            <li>
              <button onClick={() => scrollToBestSellers('jaggery')}>গুড়</button>
            </li>
            <li>
              <button onClick={() => scrollToBestSellers('all')}>সব পণ্য</button>
            </li>
          </ul>
        </div>

        <div className="footer-link-col">
          <div className="footer-col-label">আরও</div>
          <ul className="footer-link-list">
            <li>
              <a href="#our-story">আমাদের গল্প</a>
            </li>
            <li>
              <a href="https://wa.me/8801700000000?text=পাইকারি%20অর্ডার%20সম্পর্কে%20জানতে%20চাই" target="_blank" rel="noreferrer">
                পাইকারি অর্ডার
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-link-col">
          <div className="footer-col-label">সহায়তা ও নীতিমালা</div>
          <ul className="footer-link-list two-col">
            <li>
              <button onClick={() => onOpenInfo('privacy')}>গোপনীয়তা নীতি</button>
            </li>
            <li>
              <button onClick={() => onOpenInfo('refund')}>রিফান্ড ও রিটার্ন</button>
            </li>
            <li>
              <button onClick={() => onOpenInfo('shipping')}>শিপিং নীতি</button>
            </li>
            <li>
              <button onClick={() => onOpenInfo('track')}>অর্ডার ট্র্যাক</button>
            </li>
            <li>
              <button onClick={() => onOpenInfo('faq')}>প্রশ্নোত্তর</button>
            </li>
            <li>
              <a href="tel:+8801700000000">যোগাযোগ</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Oversized Wordmark Band */}
      <div className="footer-wordmark-band">
        <OversizedWordmark />
      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer-bottom-bar">
        <span>© ২০২৬ সতেজ খাদ্য (SotejKhaddo) · রাজশাহী, বাংলাদেশ</span>
        <span>খাঁটি ও প্রাকৃতিক গ্রামীণ খাবারের বিশ্বস্ত ঠিকানা</span>
      </div>
    </footer>
  );
}
