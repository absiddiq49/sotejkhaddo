import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_STAGES, toBnNumber } from '../data/products';

export default function Hero({ onOrderJaggery, onOpenProduct }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_STAGES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-section" id="top">
      <div className="hero-top">
        <div>
          <h1 className="hero-title">
            খেজুরের
            <strong>খাঁটি গুড়</strong>
          </h1>
          <p className="hero-subtitle">শীতের ভোরের রস, মাটির চুলায় জ্বাল।</p>
        </div>

        <button className="btn-primary" onClick={onOrderJaggery}>
          <span>অর্ডার করুন</span>
          <ArrowRight size={16} />
        </button>
      </div>

      {/* 4-Stage Chronological Process Accordion */}
      <div className="hero-stages" role="tablist" aria-label="গুড় তৈরির ধাপসমূহ">
        {HERO_STAGES.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={stage.id}
              role="tab"
              aria-selected={isActive}
              tabIndex={0}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIndex(idx);
                }
              }}
              className={`hero-stage-card ${isActive ? 'active' : ''} ${
                stage.isPhoto ? 'is-photo' : ''
              }`}
            >
              {/* 4-segment progress bar inside active card */}
              {isActive && (
                <div className="stage-progress-bar" aria-hidden="true">
                  {HERO_STAGES.map((_, segIdx) => (
                    <div
                      key={segIdx}
                      className={`stage-progress-seg ${
                        segIdx <= activeIndex ? 'filled' : ''
                      }`}
                    >
                      <div className="stage-progress-fill" />
                    </div>
                  ))}
                </div>
              )}

              {stage.isPhoto ? (
                <img src={stage.image} alt={stage.title} className="stage-bg" />
              ) : (
                <div className="stage-product-img-wrap">
                  <img
                    src={stage.image}
                    alt={stage.title}
                    className="stage-product-img"
                  />
                </div>
              )}

              <div className="stage-content">
                <div className="stage-time">{stage.time}</div>
                <div className="stage-title">{stage.title}</div>
                {isActive && (
                  <>
                    <p className="stage-desc">{stage.desc}</p>
                    {stage.linkLabel && (
                      <div className="stage-footer-link">
                        {stage.price && (
                          <span className="stage-price">৳{toBnNumber(stage.price)}</span>
                        )}
                        <button
                          type="button"
                          className="stage-link-underline"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (stage.productId && onOpenProduct) {
                              onOpenProduct(stage.productId);
                            }
                          }}
                        >
                          {stage.linkLabel}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
