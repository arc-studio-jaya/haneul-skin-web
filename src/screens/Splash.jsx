import React from 'react';
export default function Splash({ onNext }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg)' }} onClick={onNext}>
      <img src="/images/haneul_logo.png" alt="Haneul Skin" className="fade-in" style={{ width: '200px', objectFit: 'contain' }} />
    </div>
  );
}
