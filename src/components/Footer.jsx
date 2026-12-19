import React from 'react';
import { Mail, Phone } from 'lucide-react';

export default function Footer({ onNavigate, onOpenEmergency }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.85rem' }}>
              <img
                src="/logo-light.png"
                alt="Sanasuma Foundation"
                className="brand-logo brand-logo--footer"
              />
              <h3 style={{ margin: 0 }}>Sanasuma Foundation</h3>
            </div>
            <p style={{ fontWeight: 600, color: '#ffffff', marginBottom: '0.6rem' }}>
              Peace in Every Mind, Hope in Every Heart.
            </p>
            <p style={{ fontSize: '0.92rem', maxWidth: '52ch' }}>
              Sanasuma Foundation is dedicated to building a mentally healthier society through
              awareness, education and compassionate support. We provide accessible mental
              well-being resources, conduct community programmes and encourage individuals to
              understand their emotions, develop healthier habits and seek support when needed.
              Together, we believe every mind deserves care, understanding and hope.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }} aria-label="Footer navigation">
              {[
                { label: 'Home', hash: '#home' },
                { label: 'About us', hash: '#about' },
                { label: 'My well-being', hash: '#wellbeing' },
                { label: 'Mind Play', hash: '#mindplay' },
                { label: 'Magazine', hash: '#magazine' },
                { label: 'Contact us', hash: '#contact' },
              ].map((item) => (
                <a
                  key={item.hash}
                  href={item.hash}
                  className="footer-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.hash);
                  }}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                className="footer-link"
                onClick={onOpenEmergency}
                style={{
                  background: 'transparent',
                  border: 'none',
                  textAlign: 'left',
                  padding: '0.25rem 0',
                  cursor: 'pointer',
                  color: '#f8c3bc',
                  fontWeight: 600,
                }}
              >
                Emergency support · 1926
              </button>
            </nav>
          </div>

          <div>
            <h4>Follow us</h4>
            <div style={{ display: 'grid', gap: '0.6rem', fontSize: '0.92rem' }}>
              <a
                href="mailto:sanasumaofficial@gmail.com"
                className="footer-link"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <Mail size={15} /> sanasumaofficial@gmail.com
              </a>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#cde0dc' }}>
                <Phone size={15} /> +94 XX XXX XXXX
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.14)',
            paddingTop: '1.35rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            fontSize: '0.84rem',
            color: '#9eb8b3',
          }}
        >
          <span>© 2026 Sanasuma Foundation. All rights reserved.</span>
          <span>Free to browse · Private by default</span>
        </div>
      </div>
    </footer>
  );
}
