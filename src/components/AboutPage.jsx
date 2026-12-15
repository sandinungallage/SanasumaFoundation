import React, { useState } from 'react';
import { Award, Building2, Eye, Heart, Image as ImageIcon, ShieldCheck, Users, X } from 'lucide-react';
import { GALLERY_ITEMS, PARTNERS } from '../data/siteData';

export default function AboutPage() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <div id="about">
      <section className="hero" style={{ paddingBottom: '3rem' }}>
        <div className="container">
          <span className="eyebrow">About us</span>
          <h1>Care, understanding and hope for every community.</h1>
          <p style={{ maxWidth: '64ch', fontSize: '1.08rem' }}>
            Sanasuma Foundation is dedicated to building a mentally healthier society through
            awareness, education and compassionate support in English, සිංහල and தமிழ்.
          </p>
        </div>
      </section>

      {/* Our story */}
      <section className="section section-soft" id="about-story">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '2.5rem' }}>
            <div>
              <span className="eyebrow">Our story</span>
              <h2>Why Sanasuma began</h2>
              <p>
                Across schools, universities, workplaces and homes, so many people carry stress,
                anxiety and quiet exhaustion without knowing where to begin—or worrying that
                reaching out might affect their studies or job.
              </p>
              <p>
                Sanasuma Foundation was started to make everyday well-being tools gentle, private and
                accessible: from low-data audio and plain-language reading to community workshops
                and direct pathways to real human support.
              </p>
              <p style={{ marginBottom: 0 }}>
                Whether someone needs three minutes to catch their breath, a private space to note
                how they feel, or a workshop for their school or team, Sanasuma meets them without
                judgement.
              </p>
            </div>

            <div className="card" style={{ padding: '1.75rem' }}>
              <div
                style={{
                  height: 220,
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, #dcece8 0%, #f3efe6 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.1rem',
                  border: '1px solid var(--border)',
                  textAlign: 'center',
                  padding: '1.25rem',
                }}
              >
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.5rem',
                    marginBottom: '0.75rem',
                  }}
                >
                  SN
                </div>
                <strong style={{ color: 'var(--ink)' }}>Sandinu Nethmika Gallage</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                  Founder of Sanasuma Foundation
                </span>
              </div>
              <p style={{ fontSize: '0.9rem', marginBottom: 0, fontStyle: 'italic' }}>
                Sandinu Nethmika Gallage, founder of Sanasuma Foundation, at an event
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="section" id="about-vision">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Vision and mission</span>
            <h2>What guides every step we take</h2>
          </div>

          <div className="grid grid-2" style={{ marginBottom: '1.5rem' }}>
            <div className="card">
              <div className="badge badge-primary" style={{ marginBottom: '0.75rem' }}>
                <Eye size={14} /> Our Vision
              </div>
              <h3>Peace in every mind, hope in every heart.</h3>
              <p style={{ marginBottom: 0 }}>
                A mentally healthier society where every student, employee, woman and worker feels
                safe to understand their emotions, build gentle everyday habits and seek support
                without stigma.
              </p>
            </div>

            <div className="card">
              <div className="badge badge-accent" style={{ marginBottom: '0.75rem' }}>
                <Heart size={14} /> Our Mission
              </div>
              <h3>Accessible education, tools and human connection.</h3>
              <p style={{ marginBottom: 0 }}>
                Provide free, privacy-first well-being spaces, multilingual resources in Sinhala,
                Tamil and English, and community programmes that connect people to real support.
              </p>
            </div>
          </div>

          <div className="grid grid-3">
            <div className="card">
              <ShieldCheck size={20} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
              <h3>Privacy first</h3>
              <p style={{ marginBottom: 0 }}>
                Personal reflections belong solely to the individual—never shared with employers or
                schools.
              </p>
            </div>
            <div className="card">
              <Users size={20} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
              <h3>Inclusive &amp; low-barrier</h3>
              <p style={{ marginBottom: 0 }}>
                Built for different languages, schedules and mobile data realities across communities.
              </p>
            </div>
            <div className="card">
              <Award size={20} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
              <h3>Transparent &amp; accountable</h3>
              <p style={{ marginBottom: 0 }}>
                Committed to open annual financial reporting and clear boundaries between self-care
                and clinical care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Organisations we've worked with */}
      <section className="section section-soft" id="about-orgs">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our partners</span>
            <h2>Organisations we&apos;ve worked with</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-light)' }}>
              Sample icons. Replace with your partners&apos; logos.
            </p>
          </div>

          <div className="grid grid-3">
            {PARTNERS.map((partner) => (
              <div
                key={partner.id}
                className="card"
                style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: 'var(--primary-soft)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Building2 size={22} />
                </div>
                <div>
                  <strong style={{ display: 'block', color: 'var(--ink)' }}>{partner.name}</strong>
                  <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                    {partner.kind}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section" id="about-gallery">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Moments</span>
            <h2>Gallery</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-light)' }}>
              Placeholders. Add your event photos here.
            </p>
          </div>

          <div className="grid grid-2">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="card card-interactive"
                style={{ textAlign: 'left', cursor: 'pointer', padding: '1rem' }}
                onClick={() => setSelectedPhoto(item)}
              >
                <div
                  style={{
                    height: 180,
                    borderRadius: 'var(--radius-sm)',
                    background: item.tone,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '0.9rem',
                    color: 'var(--primary)',
                  }}
                >
                  <ImageIcon size={30} style={{ marginBottom: '0.45rem', opacity: 0.7 }} />
                  <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{item.location}</span>
                </div>
                <h3 style={{ marginBottom: '0.25rem' }}>{item.title}</h3>
                <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>{item.caption}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedPhoto && (
        <div className="modal-backdrop" onClick={() => setSelectedPhoto(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="badge badge-primary">{selectedPhoto.location}</span>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close gallery preview"
              >
                <X size={18} />
              </button>
            </div>
            <div
              style={{
                height: 240,
                borderRadius: 'var(--radius-md)',
                background: selectedPhoto.tone,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
                color: 'var(--primary)',
              }}
            >
              <ImageIcon size={44} style={{ opacity: 0.65 }} />
            </div>
            <h3>{selectedPhoto.title}</h3>
            <p style={{ marginBottom: 0 }}>{selectedPhoto.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
