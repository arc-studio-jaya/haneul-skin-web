import React from 'react';

export default function Screen7({ onGoHome }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg)', padding: '40px', textAlign: 'center' }} className="fade-in">
      
      <div className="fade-in delay-1" style={{ width: '80px', height: '80px', background: 'var(--color-secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px' }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      
      <h2 className="fade-in delay-2" style={{ fontSize: '28px', marginBottom: '16px' }}>Order Confirmed</h2>
      <p className="fade-in delay-3" style={{ fontSize: '14px', color: 'var(--color-text-light)', lineHeight: '1.6', marginBottom: '48px' }}>
        Thank you for choosing Haneul Skin.<br/>Your exquisite skincare ritual<br/>is being prepared.
      </p>

      <div className="fade-in delay-3" style={{ width: '100%' }}>
        <button className="btn-secondary" onClick={onGoHome} style={{ background: 'transparent', border: '1px solid var(--color-text-dark)' }}>
          Return Home
        </button>
      </div>
    </div>
  );
}
