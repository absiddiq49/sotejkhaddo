import React from 'react';

export function BrandLogo({ onClick }) {
  return (
    <a
      href="#top"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        lineHeight: 1,
        userSelect: 'none',
      }}
      aria-label="SotejKhaddo — সতেজ খাদ্য"
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
        <span
          style={{
            fontFamily: 'var(--font-en)',
            fontWeight: 800,
            fontSize: '21px',
            letterSpacing: '-0.03em',
            color: 'var(--brand-green)',
          }}
        >
          Sotej
        </span>
        <svg
          width="14"
          height="16"
          viewBox="0 0 18 22"
          fill="none"
          style={{ marginTop: '-6px' }}
          aria-hidden="true"
        >
          <path
            d="M16.5 1.5C9.5 1.8 2.5 6.8 1.5 15.5C1.2 18 2.2 20 2.2 20C2.2 20 9.5 19.2 13.8 13.5C17.2 9 17.3 4.2 16.5 1.5Z"
            fill="#F28C18"
          />
        </svg>
        <span
          style={{
            fontFamily: 'var(--font-en)',
            fontWeight: 800,
            fontSize: '15px',
            letterSpacing: '-0.02em',
            color: 'var(--brand-green)',
            marginTop: '3px',
          }}
        >
          khaddo
        </span>
      </div>
      <span
        style={{
          fontFamily: 'var(--font-serif)',
          fontWeight: 700,
          fontSize: '12px',
          color: 'var(--brand-green)',
          marginTop: '2px',
          letterSpacing: '0.02em',
        }}
      >
        সতেজ খাদ্য
      </span>
    </a>
  );
}

export function LeafSeparator() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M19 3C11 3.5 5 8.5 4 17C3.7 19.2 4.5 21 4.5 21C4.5 21 11.5 20.2 16 14.5C19.5 10 19.8 5.5 19 3Z"
        fill="#0E4D2B"
      />
      <path
        d="M21 7C16.5 7.5 13 10.5 12.5 15.5C12.3 17 12.8 18 12.8 18C12.8 18 17 17.4 19.5 14C21.5 11.2 21.5 8.5 21 7Z"
        fill="#F28C18"
      />
    </svg>
  );
}

export function OversizedWordmark() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'clamp(8px, 2vw, 22px)',
        width: '100%',
        padding: '12px 0',
        userSelect: 'none',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-serif)',
          fontWeight: 800,
          fontSize: 'clamp(44px, 11.5vw, 152px)',
          lineHeight: 1,
          color: 'var(--brand-green)',
          letterSpacing: '-0.02em',
        }}
      >
        সতেজ
      </span>
      <svg
        viewBox="0 0 38 48"
        fill="none"
        style={{
          width: 'clamp(22px, 4.5vw, 56px)',
          height: 'auto',
          transform: 'translateY(-14%)',
        }}
        aria-hidden="true"
      >
        <path
          d="M34 3C18 4 5 15 3 34C2.4 39.5 4.5 44 4.5 44C4.5 44 20 42 29 29C36 19 36 8 34 3Z"
          fill="#F28C18"
        />
      </svg>
      <span
        style={{
          fontFamily: 'var(--font-serif)',
          fontWeight: 800,
          fontSize: 'clamp(44px, 11.5vw, 152px)',
          lineHeight: 1,
          color: 'var(--brand-green)',
          letterSpacing: '-0.02em',
        }}
      >
        খাদ্য
      </span>
    </div>
  );
}
