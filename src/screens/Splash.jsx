import React, { useEffect } from 'react';

export default function Splash({ onNext }) {
  useEffect(() => {
    const isShown = sessionStorage.getItem('splash_shown');
    if (isShown) {
      onNext();
    } else {
      sessionStorage.setItem('splash_shown', 'true');
      const timer = setTimeout(onNext, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div style={{ flex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg)' }} onClick={onNext}>
      <img src="/images/haneul_logo.png" alt="Haneul Skin" className="fade-in" style={{ width: '200px', objectFit: 'contain' }} />
    </div>
  );
}
