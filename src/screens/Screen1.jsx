import React from 'react';

export default function Screen1({ onNext }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg)', padding: '40px' }} className="fade-in" onClick={onNext}>
      
      {/* Abstract Flower Logo mimicking Haneul Skin */}
      <svg className="flower-icon fade-in delay-1" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 50 C 30 20, 70 20, 50 50 Z" fill="var(--color-primary)" opacity="0.8" stroke="var(--color-text-dark)" strokeWidth="1"/>
        <path d="M50 50 C 80 40, 80 80, 50 50 Z" fill="var(--color-secondary)" opacity="0.8" stroke="var(--color-text-dark)" strokeWidth="1"/>
        <path d="M50 50 C 30 80, 20 50, 50 50 Z" fill="var(--color-bg)" stroke="var(--color-text-dark)" strokeWidth="1"/>
        <circle cx="50" cy="50" r="3" fill="var(--color-text-dark)" />
        <path d="M20 70 Q 50 40 80 70" stroke="var(--color-text-dark)" strokeWidth="1" fill="none"/>
      </svg>
      
      <div className="fade-in delay-2" style={{ textAlign: 'center' }}>
        <h1 className="logo-haneul">HANEUL</h1>
        <p className="logo-skin">SKIN</p>
      </div>

      <div className="fade-in delay-3" style={{ position: 'absolute', bottom: '60px', width: '100%', textAlign: 'center' }}>
        <p style={{ fontSize: '12px', color: 'var(--color-text-light)', letterSpacing: '2px', textTransform: 'uppercase' }}>Tap anywhere to enter</p>
      </div>
    </div>
  );
}
