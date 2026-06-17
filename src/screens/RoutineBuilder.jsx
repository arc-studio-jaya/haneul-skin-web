import React, { useState } from 'react';
import { Sparkles, Droplet, Sun, Moon, CheckCircle } from 'lucide-react';
import { ChevronLeft } from '../icons';

export default function RoutineBuilder({ products, onAddToCart, goBack }) {
  const [step, setStep] = useState(1);
  const [skinType, setSkinType] = useState('');
  const [concern, setConcern] = useState('');
  const [sensitivity, setSensitivity] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [routine, setRoutine] = useState([]);

  const handleAnalyze = () => {
    setAnalyzing(true);
    // Simulate AI analysis delay
    setTimeout(() => {
      // Logic to pick 4 products
      const cleanser = products.find(p => p.category === 'Facial Wash' && p.description.toLowerCase().includes(skinType === 'Oily' ? 'sebum' : 'lembut')) || products.find(p => p.category === 'Facial Wash');
      const toner = products.find(p => p.category === 'Toner' && p.description.toLowerCase().includes(concern === 'Acne' ? 'acne' : 'cerah')) || products.find(p => p.category === 'Toner');
      const serum = products.find(p => p.category === 'Serum' && p.description.toLowerCase().includes(concern === 'Anti-Aging' ? 'anti' : 'hydra')) || products.find(p => p.category === 'Serum');
      const moist = products.find(p => p.category === 'Moisturizer') || products.find(p => p.category === 'Cream') || products[0];
      
      setRoutine([cleanser, toner, serum, moist].filter(Boolean));
      setAnalyzing(false);
      setStep(4);
    }, 2500);
  };

  const addAllToCart = () => {
    routine.forEach(p => onAddToCart(p));
    alert("Bundle added to Cart!");
    goBack();
  };

  const OptionBtn = ({ label, icon, onClick }) => (
    <div onClick={onClick} style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', background: 'var(--color-white)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', cursor: 'pointer' }}>
      <span style={{ fontSize: '14px', fontWeight: '500' }}>{label}</span>
      <div style={{ color: 'var(--color-text-light)' }}>{icon}</div>
    </div>
  );

  return (
    <div className="scroll-area fade-in" style={{ paddingBottom: '40px' }}>
      <div className="screen-header fade-in">
        <button className="back-btn" onClick={goBack}><ChevronLeft/></button>
        <h2 style={{ flex: 1, textAlign: 'center', marginRight: '32px' }}>Skin Analyzer</h2>
      </div>

      <div style={{ padding: '24px 20px' }}>
        {step < 4 && !analyzing && (
          <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
            <div style={{ flex: 1, height: '6px', borderRadius: '4px', background: step >= 1 ? 'var(--color-text-dark)' : 'rgba(0,0,0,0.1)' }}></div>
            <div style={{ flex: 1, height: '6px', borderRadius: '4px', background: step >= 2 ? 'var(--color-text-dark)' : 'rgba(0,0,0,0.1)' }}></div>
            <div style={{ flex: 1, height: '6px', borderRadius: '4px', background: step >= 3 ? 'var(--color-text-dark)' : 'rgba(0,0,0,0.1)' }}></div>
          </div>
        )}

        {step === 1 && (
          <div className="fade-in">
            <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>What is your skin type?</h2>
            <p style={{ color: 'var(--color-text-light)', marginBottom: '24px', fontSize: '14px' }}>Let's start with the basics.</p>
            {['Dry', 'Oily', 'Combination', 'Normal'].map(type => (
              <OptionBtn key={type} label={type} icon={<Droplet size={20} />} onClick={() => { setSkinType(type); setStep(2); }} />
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="fade-in">
            <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Main skin concern?</h2>
            <p style={{ color: 'var(--color-text-light)', marginBottom: '24px', fontSize: '14px' }}>We'll target this specific issue.</p>
            {['Acne & Blemishes', 'Dullness & Dark Spots', 'Anti-Aging', 'Redness'].map(c => (
              <OptionBtn key={c} label={c} icon={<Sun size={20} />} onClick={() => { setConcern(c); setStep(3); }} />
            ))}
          </div>
        )}

        {step === 3 && !analyzing && (
          <div className="fade-in">
            <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Skin Sensitivity?</h2>
            <p style={{ color: 'var(--color-text-light)', marginBottom: '24px', fontSize: '14px' }}>Does your skin react easily to products?</p>
            {['Very Sensitive', 'Moderately Sensitive', 'Not Sensitive'].map(s => (
              <OptionBtn key={s} label={s} icon={<Moon size={20} />} onClick={() => { setSensitivity(s); handleAnalyze(); }} />
            ))}
          </div>
        )}

        {analyzing && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '60px 0' }}>
            <div style={{ width: '80px', height: '80px', background: 'var(--color-text-dark)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
              <Sparkles size={40} color="white" />
            </div>
            <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Analyzing Profile...</h2>
            <p style={{ color: 'var(--color-text-light)', fontSize: '14px', textAlign: 'center' }}>Finding the perfect matches from our products</p>
          </div>
        )}

        {step === 4 && !analyzing && (
          <div className="fade-in">
            <div style={{ background: 'var(--color-text-dark)', color: 'white', padding: '24px', borderRadius: '20px', textAlign: 'center', marginBottom: '32px' }}>
              <CheckCircle size={48} style={{ margin: '0 auto 16px' }} />
              <h2 style={{ fontSize: '24px', marginBottom: '8px', color: 'white' }}>Your Curated Routine</h2>
              <p style={{ fontSize: '13px', opacity: 0.9 }}>Based on your {skinType.toLowerCase()} skin and {concern.toLowerCase()} concerns.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
              {routine.map((p, idx) => (
                <div key={idx} style={{ background: 'var(--color-white)', padding: '16px', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--color-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold' }}>
                    {idx + 1}
                  </div>
                  <img src={p.image} alt={p.name} style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '8px' }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '11px', color: 'var(--color-text-light)', textTransform: 'uppercase', marginBottom: '4px' }}>{p.category}</p>
                    <h3 style={{ fontSize: '14px', lineHeight: '1.4', marginBottom: '4px', fontFamily: 'var(--font-sans)', fontWeight: '600' }}>{p.name}</h3>
                    <p className="price" style={{ fontSize: '14px' }}>Rp {p.price.toLocaleString('id-ID')}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn-primary" onClick={addAllToCart}>
              <Sparkles size={20} />
              Add Bundle to Cart
            </button>
            <p style={{ textAlign: 'center', fontSize: '11px', color: 'var(--color-text-light)', marginTop: '16px' }}>Bundling saves you 15% automatically at checkout.</p>
          </div>
        )}
      </div>
    </div>
  );
}
