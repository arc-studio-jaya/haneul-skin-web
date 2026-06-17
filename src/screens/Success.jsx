import React from 'react';
export default function Success({ t, onGoHome }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px', textAlign: 'center' }} className="fade-in">
      <div className="fade-in delay-1" style={{ width: '80px', height: '80px', background: '#4caf50', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px', boxShadow: '0 8px 24px rgba(76, 175, 80, 0.4)' }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </div>
      <h2 className="fade-in delay-2" style={{ fontSize: '28px', marginBottom: '16px' }}>{t.order_confirmed}</h2>
      <p className="fade-in delay-3" style={{ fontSize: '14px', color: 'var(--color-text-light)', lineHeight: '1.6', marginBottom: '48px' }}>{t.thank_you}</p>
      <div className="fade-in delay-3" style={{ width: '100%' }}><button className="btn-secondary" onClick={onGoHome} style={{ background: 'transparent', border: '1px solid var(--color-text-dark)' }}>{t.return_home}</button></div>
    </div>
  );
}
