import React, { useState } from 'react';
import { ChevronDown, Menu, PhoneCall, User, X } from 'lucide-react';
import { TRANSLATIONS } from '../data/siteData';

export default function Header({
  activeRoute,
  onNavigate,
  lang,
  onChangeLang,
  onOpenEmergency,
  onOpenProfile,
  onOpenAuth,
  auth,
  profile,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const isSectionActive = (prefix) => {
    if (prefix === 'home') return activeRoute === '#home' || activeRoute === '#steps';
    return activeRoute.startsWith(`#${prefix}`);
  };

  const handleLink = (hash) => {
    setMobileOpen(false);
    onNavigate(hash);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="#home"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            handleLink('#home');
          }}
        >
          <img
            src="/logo.png"
            alt=""
            className="brand-logo"
            aria-hidden="true"
          />
          <span>SanasumaFoundation</span>
        </a>

        <nav className="nav-desktop" aria-label="Main navigation">
          <div className="nav-item">
            <a
              href="#home"
              className={`nav-link ${isSectionActive('home') ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleLink('#home');
              }}
            >
              Home
            </a>
          </div>

          <div className="nav-item">
            <button
              type="button"
              className={`nav-link ${isSectionActive('about') ? 'active' : ''}`}
              onClick={() => handleLink('#about')}
            >
              About us <ChevronDown size={14} />
            </button>
            <div className="nav-dropdown" role="menu">
              <button type="button" className="dropdown-link" onClick={() => handleLink('#about')}>
                <span>About us</span>
                <small>Overview &amp; values</small>
              </button>
              <button type="button" className="dropdown-link" onClick={() => handleLink('#about-story')}>
                <span>Our story</span>
                <small>Founder &amp; purpose</small>
              </button>
              <button type="button" className="dropdown-link" onClick={() => handleLink('#about-vision')}>
                <span>Vision and mission</span>
                <small>Where we are headed</small>
              </button>
              <button type="button" className="dropdown-link" onClick={() => handleLink('#about-orgs')}>
                <span>Organisations we&apos;ve worked with</span>
                <small>Community &amp; campus partners</small>
              </button>
              <button type="button" className="dropdown-link" onClick={() => handleLink('#about-gallery')}>
                <span>Gallery</span>
                <small>Moments &amp; events</small>
              </button>
            </div>
          </div>

          <div className="nav-item">
            <a
              href="#wellbeing"
              className={`nav-link ${isSectionActive('wellbeing') ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleLink('#wellbeing');
              }}
            >
              My well-being
            </a>
          </div>

          <div className="nav-item">
            <a
              href="#mindplay"
              className={`nav-link ${isSectionActive('mindplay') ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleLink('#mindplay');
              }}
            >
              Mind Play
            </a>
          </div>

          <div className="nav-item">
            <button
              type="button"
              className={`nav-link ${isSectionActive('magazine') ? 'active' : ''}`}
              onClick={() => handleLink('#magazine')}
            >
              Magazine <ChevronDown size={14} />
            </button>
            <div className="nav-dropdown" role="menu">
              <button type="button" className="dropdown-link" onClick={() => handleLink('#magazine')}>
                <span>Magazine</span>
                <small>සැනසුම · Issue 01</small>
              </button>
              <button type="button" className="dropdown-link" onClick={() => handleLink('#magazine-fresh')}>
                <span>Freshly published</span>
                <small>New plain-language reads</small>
              </button>
              <button type="button" className="dropdown-link" onClick={() => handleLink('#magazine-featured')}>
                <span>Featured posts</span>
                <small>Articles &amp; audio podcasts</small>
              </button>
              <button type="button" className="dropdown-link" onClick={() => handleLink('#magazine-videos')}>
                <span>Popular videos</span>
                <small>Sinhala, Tamil &amp; English talks</small>
              </button>
            </div>
          </div>

          <div className="nav-item">
            <button
              type="button"
              className={`nav-link ${isSectionActive('contact') ? 'active' : ''}`}
              onClick={() => handleLink('#contact')}
            >
              Contact us <ChevronDown size={14} />
            </button>
            <div className="nav-dropdown" role="menu">
              <button type="button" className="dropdown-link" onClick={() => handleLink('#contact')}>
                <span>Contact us</span>
                <small>Start a conversation</small>
              </button>
              <button type="button" className="dropdown-link" onClick={() => handleLink('#contact-form')}>
                <span>Send us a message</span>
                <small>Questions &amp; ideas</small>
              </button>
              <button type="button" className="dropdown-link" onClick={() => handleLink('#contact-workshop')}>
                <span>Request a workshop</span>
                <small>Schools, campuses &amp; offices</small>
              </button>
              <button type="button" className="dropdown-link" onClick={() => handleLink('#contact-donate')}>
                <span>Donate</span>
                <small>Support our programmes</small>
              </button>
              <button type="button" className="dropdown-link" onClick={() => handleLink('#contact-volunteer')}>
                <span>Volunteer</span>
                <small>Share your time &amp; skills</small>
              </button>
            </div>
          </div>
        </nav>

        <div className="header-actions">
          <div className="lang-pill hide-xs" role="group" aria-label="Language selection">
            {[
              { code: 'en', label: 'EN' },
              { code: 'si', label: 'සිං' },
              { code: 'ta', label: 'தமி' },
            ].map((item) => (
              <button
                key={item.code}
                type="button"
                className={`lang-btn ${lang === item.code ? 'active' : ''}`}
                onClick={() => onChangeLang(item.code)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-sm btn-urgent"
            onClick={onOpenEmergency}
          >
            <PhoneCall size={13} />
            <span>{t.needHelp}</span>
          </button>

          <button
            type="button"
            className="btn btn-sm btn-outline hide-xs"
            onClick={onOpenProfile}
            title="Your profile"
            style={{ paddingLeft: profile.avatar ? '0.35rem' : undefined }}
          >
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt="Profile"
                style={{ width: 22, height: 22, borderRadius: '50%', objectFit: 'cover' }}
              />
            ) : (
              <User size={15} />
            )}
            <span>{profile.firstName || (auth.signedIn ? auth.name || 'Profile' : 'Profile')}</span>
          </button>

          {!auth.signedIn && (
            <button
              type="button"
              className="btn btn-sm btn-primary hide-xs"
              onClick={() => onOpenAuth('signin')}
            >
              Sign in
            </button>
          )}

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          <div style={{ display: 'grid', gap: '0.35rem' }}>
            <button type="button" className="dropdown-link" onClick={() => handleLink('#home')}>
              Home
            </button>
            <button type="button" className="dropdown-link" onClick={() => handleLink('#about')}>
              About us · Story, Vision, Partners, Gallery
            </button>
            <button type="button" className="dropdown-link" onClick={() => handleLink('#wellbeing')}>
              My well-being
            </button>
            <button type="button" className="dropdown-link" onClick={() => handleLink('#mindplay')}>
              Mind Play
            </button>
            <button type="button" className="dropdown-link" onClick={() => handleLink('#magazine')}>
              Magazine · Articles, Videos, Podcasts
            </button>
            <button type="button" className="dropdown-link" onClick={() => handleLink('#contact')}>
              Contact us · Message, Workshop, Donate, Volunteer
            </button>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.5rem',
                paddingTop: '0.75rem',
                marginTop: '0.35rem',
                borderTop: '1px solid var(--border)',
              }}
            >
              <div className="lang-pill" role="group" aria-label="Language selection mobile">
                {[
                  { code: 'en', label: 'EN' },
                  { code: 'si', label: 'සිං' },
                  { code: 'ta', label: 'தமி' },
                ].map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    className={`lang-btn ${lang === item.code ? 'active' : ''}`}
                    onClick={() => onChangeLang(item.code)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.45rem' }}>
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenProfile();
                  }}
                >
                  Profile
                </button>
                {!auth.signedIn && (
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth('signin');
                    }}
                  >
                    Sign in
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
