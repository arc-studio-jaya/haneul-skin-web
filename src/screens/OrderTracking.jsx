import React from 'react';
export default function OrderTracking({ t, orders, onBack }) {
  const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p);

  return (
    <>
      <div className="screen-header fade-in">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2 style={{ flex: 1, textAlign: 'center', marginRight: '32px' }}>{t.track_order}</h2>
      </div>
      <div className="scroll-area fade-in delay-1" style={{ paddingTop: '20px' }}>
        {orders.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--color-text-light)', marginTop: '40px' }}>No orders yet.</p>
        ) : (
          orders.map((o, i) => (
            <div key={i} style={{ background: 'var(--color-white)', borderRadius: 'var(--radius-md)', padding: '20px', marginBottom: '16px', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px dashed rgba(0,0,0,0.1)', paddingBottom: '12px' }}>
                <span style={{ fontWeight: '600', fontSize: '14px' }}>Order #{o.id}</span>
                <span style={{ fontSize: '12px', color: 'var(--color-text-light)' }}>{o.date}</span>
              </div>
              
              <div className="timeline">
                <div className={`timeline-item ${o.status === 'processing' || o.status === 'shipped' || o.status === 'delivered' ? 'active' : ''}`}>
                  <div className="timeline-date">Step 1</div>
                  <div className="timeline-title">{t.status_processing}</div>
                </div>
                <div className={`timeline-item ${o.status === 'shipped' || o.status === 'delivered' ? 'active' : ''}`}>
                  <div className="timeline-date">Step 2</div>
                  <div className="timeline-title">{t.status_shipped}</div>
                </div>
                <div className={`timeline-item ${o.status === 'delivered' ? 'active' : ''}`} style={{ marginBottom: 0 }}>
                  <div className="timeline-date">Step 3</div>
                  <div className="timeline-title">{t.status_delivered}</div>
                </div>
              </div>
              
              <div style={{ marginTop: '20px', background: 'var(--color-bg)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                <p style={{ fontSize: '12px', color: 'var(--color-text-light)', marginBottom: '4px' }}>Items ({o.items.length})</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {o.items.slice(0, 3).map((item, idx) => (
                      <div key={idx} style={{ width: '32px', height: '32px', borderRadius: '4px', overflow: 'hidden' }}>
                        <img src={item.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                    ))}
                    {o.items.length > 3 && <div style={{ width: '32px', height: '32px', borderRadius: '4px', background: 'rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>+{o.items.length - 3}</div>}
                  </div>
                  <span className="price" style={{ fontSize: '16px' }}>{formatPrice(o.total)}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
