import React, { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Headphones, Play, Video, X } from 'lucide-react';
import { MAGAZINE_POSTS, POPULAR_VIDEOS } from '../data/siteData';

const COVER_STYLES = {
  Stress: {
    bg: 'linear-gradient(135deg, #dfece8 0%, #c8dfd9 100%)',
    ink: '#174946',
  },
  Sleep: {
    bg: 'linear-gradient(135deg, #e5e4f2 0%, #d5d3e8 100%)',
    ink: '#3f3d5e',
  },
  Relationships: {
    bg: 'linear-gradient(135deg, #f9e6df 0%, #f1d2c7 100%)',
    ink: '#7d3923',
  },
  'Self-care': {
    bg: 'linear-gradient(135deg, #f4ece0 0%, #e8dcc8 100%)',
    ink: '#5b4528',
  },
  Podcast: {
    bg: 'linear-gradient(135deg, #1f5e5b 0%, #3a7d78 100%)',
    ink: '#ffffff',
  },
};

export default function MagazinePage({ onNavigate }) {
  const [filterCat, setFilterCat] = useState('All');
  const [filterLang, setFilterLang] = useState('All');
  const [activeArticle, setActiveArticle] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  const filteredPosts = useMemo(() => {
    return MAGAZINE_POSTS.filter((post) => {
      const catOk =
        filterCat === 'All' || post.category === filterCat || post.type === filterCat;
      const langOk = filterLang === 'All' || post.language === filterLang;
      return catOk && langOk;
    });
  }, [filterCat, filterLang]);

  const freshPosts = filteredPosts.filter((p) => p.fresh);
  const featuredPosts = filteredPosts.filter((p) => p.featured);

  const renderPostCard = (post, isFeatured = false) => {
    const cover =
      post.type === 'Podcast'
        ? COVER_STYLES.Podcast
        : COVER_STYLES[post.category] || COVER_STYLES.Stress;

    return (
      <article key={post.id} className="card card-interactive">
        <div className="mag-cover-strip" style={{ background: cover.bg, color: cover.ink }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              {post.type} · {post.category}
            </span>
            <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>{post.readTime}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>{post.language}</span>
            {post.type === 'Podcast' ? <Headphones size={20} /> : <BookOpen size={20} />}
          </div>
        </div>

        <h3 style={{ marginBottom: '0.45rem' }}>{post.title}</h3>
        <p style={{ fontSize: '0.94rem' }}>{post.excerpt}</p>
        <button
          type="button"
          className={`btn btn-sm ${isFeatured ? 'btn-outline' : 'btn-secondary'}`}
          onClick={() => setActiveArticle(post)}
        >
          {post.type === 'Podcast' ? <Headphones size={14} /> : <BookOpen size={14} />}
          {post.type === 'Podcast'
            ? 'Listen / Read transcript'
            : isFeatured
              ? 'Read featured post'
              : 'Read article'}
        </button>
      </article>
    );
  };

  return (
    <div id="magazine">
      {/* Editorial Banner */}
      <section className="section" style={{ paddingBottom: '2rem', paddingTop: '2.25rem' }}>
        <div className="container">
          <div className="mag-banner">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: '2rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                    opacity: 0.8,
                    marginBottom: '0.55rem',
                  }}
                >
                  EX · PLORE NOW
                </div>
                <h1 style={{ marginBottom: '0.6rem' }}>EXPLORE NOW</h1>
                <p style={{ fontSize: '1.12rem', opacity: 0.94, marginBottom: '1.4rem' }}>
                  <strong>සැනසුම</strong> Magazine · Issue 01 — Plain-language reading, talks and
                  audio in English, සිංහල and தமிழ்.
                </p>
                <button
                  type="button"
                  className="btn"
                  style={{ background: '#ffffff', color: 'var(--primary)' }}
                  onClick={() => onNavigate('#magazine-fresh')}
                >
                  Explore Magazine →
                </button>
              </div>
              <div
                aria-hidden="true"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '3.9rem',
                  lineHeight: 0.92,
                  opacity: 0.16,
                  fontWeight: 600,
                  userSelect: 'none',
                }}
              >
                PLORE
                <br />
                NOW
              </div>
            </div>
          </div>

          {/* Filter Strip */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.85rem',
              marginTop: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {['All', 'Stress', 'Sleep', 'Relationships', 'Self-care', 'Podcast'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`tag-chip ${filterCat === cat ? 'selected' : ''}`}
                  onClick={() => setFilterCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="lang-pill">
              {['All', 'English', 'සිංහල', 'தமிழ்'].map((l) => (
                <button
                  key={l}
                  type="button"
                  className={`lang-btn ${filterLang === l ? 'active' : ''}`}
                  onClick={() => setFilterLang(l)}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Freshly published */}
      <section className="section section-soft" id="magazine-fresh">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">New this month</span>
            <h2>Freshly published</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-light)' }}>
              Sample posts for the design. Replace with your articles.
            </p>
          </div>

          {freshPosts.length === 0 ? (
            <div className="card">
              <p style={{ marginBottom: 0 }}>No articles match this filter right now.</p>
            </div>
          ) : (
            <div className="grid grid-2">{freshPosts.map((p) => renderPostCard(p, false))}</div>
          )}
        </div>
      </section>

      {/* Featured posts & Podcasts */}
      <section className="section" id="magazine-featured">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our picks</span>
            <h2>Featured posts</h2>
          </div>

          {featuredPosts.length === 0 ? (
            <div className="card">
              <p style={{ marginBottom: 0 }}>No featured posts match this filter.</p>
            </div>
          ) : (
            <div className="grid grid-2">{featuredPosts.map((p) => renderPostCard(p, true))}</div>
          )}
        </div>
      </section>

      {/* Popular videos */}
      <section className="section section-soft" id="magazine-videos">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '2rem',
            }}
          >
            <div>
              <span className="eyebrow">Watch</span>
              <h2 style={{ marginBottom: 0 }}>Popular videos</h2>
            </div>
            <div>
              <a
                href="https://www.youtube.com/@SanasumaFoundation"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <Video size={16} /> Visit YouTube Channel <ExternalLink size={14} />
              </a>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-light)', marginTop: '0.35rem' }}>
                Placeholder link. Add your channel address.
              </div>
            </div>
          </div>

          <div className="grid grid-3">
            {POPULAR_VIDEOS.map((vid) => (
              <div key={vid.id} className="card card-interactive">
                <div
                  style={{
                    height: 160,
                    borderRadius: 'var(--radius-sm)',
                    background: 'linear-gradient(135deg, #1a4f4c 0%, #3a817b 100%)',
                    color: '#fff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '0.9rem',
                    position: 'relative',
                  }}
                >
                  <button
                    type="button"
                    aria-label={`Play ${vid.title}`}
                    onClick={() => setActiveVideo(vid)}
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: '50%',
                      border: 'none',
                      background: 'rgba(255,255,255,0.95)',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
                    }}
                  >
                    <Play size={20} fill="currentColor" />
                  </button>
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 10,
                      right: 10,
                      fontSize: '0.75rem',
                      background: 'rgba(0,0,0,0.45)',
                      padding: '0.18rem 0.55rem',
                      borderRadius: 6,
                    }}
                  >
                    {vid.duration}
                  </span>
                </div>
                <span className="badge" style={{ marginBottom: '0.5rem' }}>
                  {vid.language}
                </span>
                <h3>{vid.title}</h3>
                <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>{vid.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="modal-backdrop" onClick={() => setActiveArticle(null)}>
          <div role="dialog" aria-modal="true" className="modal-panel modal-panel-wide" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                <span className="badge badge-primary">{activeArticle.category}</span>
                <span className="badge">{activeArticle.language}</span>
                <span className="badge">{activeArticle.readTime}</span>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
              >
                <X size={18} />
              </button>
            </div>
            <h2>{activeArticle.title}</h2>
            <div style={{ display: 'grid', gap: '0.9rem', marginTop: '1rem' }}>
              {activeArticle.body.map((para, idx) => (
                <p key={idx} style={{ color: 'var(--ink)', marginBottom: 0, fontSize: '1.02rem' }}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Video Preview Modal */}
      {activeVideo && (
        <div className="modal-backdrop" onClick={() => setActiveVideo(null)}>
          <div role="dialog" aria-modal="true" className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <span className="badge badge-primary">{activeVideo.language}</span>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video preview"
              >
                <X size={18} />
              </button>
            </div>
            <h3>{activeVideo.title}</h3>
            <p>{activeVideo.desc}</p>
            <div
              style={{
                padding: '1.5rem',
                borderRadius: 'var(--radius-md)',
                background: 'var(--surface-soft)',
                border: '1px solid var(--border)',
                textAlign: 'center',
              }}
            >
              <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                Video playback connects to your YouTube embed once published.
              </p>
              <a
                href="https://www.youtube.com/@SanasumaFoundation"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-primary"
              >
                Open YouTube Channel <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
