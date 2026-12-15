import React, { useState } from 'react';
import {
  CheckCircle2,
  FileText,
  Heart,
  Landmark,
  MapPin,
  Paperclip,
  Plus,
  Send,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';

const WORKSHOP_GROUPS = [
  'Schools & Educational Institutions',
  'Universities & Student Associations',
  'Corporate Offices & Workplaces',
  'Government & Private Organisations',
  'Community Groups & Youth Organisations',
  'Clubs, Societies & NGOs',
];

export default function ContactPage({ showToast }) {
  // 1. Send us a message
  const [msgForm, setMsgForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'General inquiry',
    message: '',
    agree: false,
  });
  const [msgSent, setMsgSent] = useState(false);

  // 2. Request a workshop
  const [wsForm, setWsForm] = useState({
    name: '',
    organisation: '',
    designation: '',
    email: '',
    phone: '',
    participants: '',
    date: '',
    location: '',
    notes: '',
  });
  const [wsSent, setWsSent] = useState(false);

  // 3. Donate receipt
  const [donateForm, setDonateForm] = useState({
    name: '',
    email: '',
    phone: '',
    amount: '',
    date: '',
    receiptName: '',
    message: '',
  });
  const [donateSent, setDonateSent] = useState(false);

  // 4. Volunteer
  const [volForm, setVolForm] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    cvName: '',
  });
  const [skillInput, setSkillInput] = useState('');
  const [skills, setSkills] = useState([]);
  const [volSent, setVolSent] = useState(false);

  const handleMsgSubmit = (e) => {
    e.preventDefault();
    if (!msgForm.agree) {
      showToast('Please tick the agreement checkbox before sending.');
      return;
    }
    setMsgSent(true);
    showToast('Thank you! Your message has been recorded (preview).');
  };

  const handleWsSubmit = (e) => {
    e.preventDefault();
    setWsSent(true);
    showToast('Workshop request submitted (preview). Our team will be in touch.');
  };

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    setDonateSent(true);
    showToast('Thank you for your generosity! Receipt recorded (preview).');
  };

  const addSkill = () => {
    const clean = skillInput.trim();
    if (!clean) return;
    if (skills.length >= 5) {
      showToast('You can add up to 5 skills & experiences.');
      return;
    }
    if (!skills.includes(clean)) {
      setSkills((prev) => [...prev, clean]);
    }
    setSkillInput('');
  };

  const handleVolSubmit = (e) => {
    e.preventDefault();
    setVolSent(true);
    showToast('Volunteer application submitted (preview). Thank you!');
  };

  return (
    <div id="contact">
      {/* Intro */}
      <section className="hero" style={{ paddingBottom: '2.5rem' }}>
        <div className="container">
          <span className="eyebrow">Contact us</span>
          <h1>Let&rsquo;s Start a Conversation.</h1>
          <p style={{ maxWidth: '64ch', fontSize: '1.05rem' }}>
            Whether you have a question, an idea, a partnership proposal or simply wish to learn
            more about our work, we&rsquo;d love to hear from you. At Sanasuma Foundation, every
            conversation is an opportunity to create understanding, build connections and make a
            positive difference.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1.25rem' }}>
            <a href="#contact-form" className="btn btn-sm btn-secondary">
              Send us a message
            </a>
            <a href="#contact-workshop" className="btn btn-sm btn-secondary">
              Request a workshop
            </a>
            <a href="#contact-donate" className="btn btn-sm btn-secondary">
              Donate
            </a>
            <a href="#contact-volunteer" className="btn btn-sm btn-secondary">
              Volunteer
            </a>
          </div>
        </div>
      </section>

      {/* 1. Send us a message */}
      <section className="section section-soft" id="contact-form">
        <div className="container">
          <div className="card" style={{ padding: '2rem', maxWidth: 780, margin: '0 auto' }}>
            <h2>Send us a message</h2>
            <p>Fill in the form and our team will get back to you.</p>

            {msgSent ? (
              <div
                style={{
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--success-soft)',
                  border: '1px solid #c3e2d3',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                  <CheckCircle2 size={20} color="var(--success)" />
                  <strong>Message received (Preview)</strong>
                </div>
                <p style={{ marginBottom: '0.85rem' }}>
                  Thank you, {msgForm.name || 'friend'}. In the live release, this routes directly to
                  Sanasuma Foundation.
                </p>
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={() => {
                    setMsgSent(false);
                    setMsgForm({
                      name: '',
                      email: '',
                      phone: '',
                      topic: 'General inquiry',
                      message: '',
                      agree: false,
                    });
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleMsgSubmit}>
                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="msg-name">
                      Full name
                    </label>
                    <input
                      id="msg-name"
                      className="input"
                      required
                      value={msgForm.name}
                      onChange={(e) => setMsgForm({ ...msgForm, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="msg-email">
                      Email address
                    </label>
                    <input
                      id="msg-email"
                      type="email"
                      className="input"
                      required
                      value={msgForm.email}
                      onChange={(e) => setMsgForm({ ...msgForm, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="msg-phone">
                      Phone number
                    </label>
                    <input
                      id="msg-phone"
                      type="tel"
                      className="input"
                      value={msgForm.phone}
                      onChange={(e) => setMsgForm({ ...msgForm, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="msg-topic">
                      Topic
                    </label>
                    <select
                      id="msg-topic"
                      className="select"
                      value={msgForm.topic}
                      onChange={(e) => setMsgForm({ ...msgForm, topic: e.target.value })}
                    >
                      <option>General inquiry</option>
                      <option>Partnership proposal</option>
                      <option>Media &amp; Magazine</option>
                      <option>Feedback or support</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="msg-body">
                    Message (optional)
                  </label>
                  <textarea
                    id="msg-body"
                    className="textarea"
                    value={msgForm.message}
                    onChange={(e) => setMsgForm({ ...msgForm, message: e.target.value })}
                  />
                </div>

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    marginBottom: '1.25rem',
                    cursor: 'pointer',
                    fontSize: '0.92rem',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={msgForm.agree}
                    onChange={(e) => setMsgForm({ ...msgForm, agree: e.target.checked })}
                  />
                  <span>I agree to be contacted regarding this inquiry.</span>
                </label>

                <button type="submit" className="btn btn-primary">
                  <Send size={15} /> Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 2. Request a workshop */}
      <section className="section" id="contact-workshop">
        <div className="container">
          <div className="grid grid-2" style={{ gap: '2rem', alignItems: 'start' }}>
            <div>
              <span className="eyebrow">Request a workshop</span>
              <h2>Bring Well-being to Your Community.</h2>
              <p style={{ fontWeight: 600, color: 'var(--primary)' }}>
                Let&rsquo;s Create Healthier Spaces Together.
              </p>
              <p>
                A mentally healthier society begins with informed and supportive communities.
                Sanasuma Foundation conducts mental well-being awareness programmes and educational
                workshops designed to encourage open conversations, improve understanding and
                promote healthier ways of managing everyday challenges.
              </p>
              <p>
                Whether you represent a school, university, workplace, organisation or community
                group, invite us to collaborate on a programme that supports the well-being of your
                people.
              </p>

              <h3 style={{ marginTop: '1.5rem' }}>Who Can Request a Workshop?</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {WORKSHOP_GROUPS.map((g) => (
                  <span key={g} className="badge badge-primary">
                    <Users size={13} /> {g}
                  </span>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: '1.75rem' }}>
              {wsSent ? (
                <div
                  style={{
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--success-soft)',
                  }}
                >
                  <CheckCircle2 size={22} color="var(--success)" style={{ marginBottom: '0.5rem' }} />
                  <h3>Workshop request received</h3>
                  <p>
                    Thank you for inviting Sanasuma Foundation to {wsForm.organisation || 'your community'}.
                  </p>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => setWsSent(false)}
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleWsSubmit}>
                  <div className="grid grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="ws-name">
                        Full name
                      </label>
                      <input
                        id="ws-name"
                        className="input"
                        required
                        value={wsForm.name}
                        onChange={(e) => setWsForm({ ...wsForm, name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="ws-org">
                        Organisation / Institution
                      </label>
                      <input
                        id="ws-org"
                        className="input"
                        required
                        value={wsForm.organisation}
                        onChange={(e) => setWsForm({ ...wsForm, organisation: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="ws-desig">
                        Your designation
                      </label>
                      <input
                        id="ws-desig"
                        className="input"
                        value={wsForm.designation}
                        onChange={(e) => setWsForm({ ...wsForm, designation: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="ws-email">
                        Email address
                      </label>
                      <input
                        id="ws-email"
                        type="email"
                        className="input"
                        required
                        value={wsForm.email}
                        onChange={(e) => setWsForm({ ...wsForm, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="ws-phone">
                        Contact number
                      </label>
                      <input
                        id="ws-phone"
                        type="tel"
                        className="input"
                        required
                        value={wsForm.phone}
                        onChange={(e) => setWsForm({ ...wsForm, phone: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="ws-count">
                        Expected no. of participants
                      </label>
                      <input
                        id="ws-count"
                        type="number"
                        min="1"
                        className="input"
                        value={wsForm.participants}
                        onChange={(e) => setWsForm({ ...wsForm, participants: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="ws-date">
                        Preferred date
                      </label>
                      <input
                        id="ws-date"
                        type="date"
                        className="input"
                        value={wsForm.date}
                        onChange={(e) => setWsForm({ ...wsForm, date: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="ws-location">
                        Preferred location
                      </label>
                      <input
                        id="ws-location"
                        className="input"
                        placeholder="City, school, or online"
                        value={wsForm.location}
                        onChange={(e) => setWsForm({ ...wsForm, location: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Map pin placeholder */}
                  <div
                    style={{
                      padding: '1.1rem',
                      borderRadius: 'var(--radius-md)',
                      background:
                        'radial-gradient(circle at 30% 40%, #e4f0ed 0%, #f5f2ea 100%)',
                      border: '1px dashed var(--border-strong)',
                      marginBottom: '1rem',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.65rem',
                        marginBottom: '0.65rem',
                      }}
                    >
                      <span
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: '50%',
                          background: 'var(--primary)',
                          color: '#fff',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <MapPin size={16} />
                      </span>
                      <span style={{ fontSize: '0.88rem', color: 'var(--ink)', fontWeight: 500 }}>
                        {wsForm.location
                          ? `Map pin set near: ${wsForm.location} · Live map to be connected`
                          : 'Map pin appears here · Live map to be connected'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {['Colombo', 'Kandy', 'Galle', 'Kurunegala', 'Online'].map((city) => (
                        <button
                          key={city}
                          type="button"
                          className={`tag-chip ${wsForm.location === city ? 'selected' : ''}`}
                          style={{ padding: '0.25rem 0.65rem', fontSize: '0.76rem' }}
                          onClick={() => setWsForm({ ...wsForm, location: city })}
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="ws-notes">
                      Additional requirements (optional)
                    </label>
                    <textarea
                      id="ws-notes"
                      className="textarea"
                      placeholder="Language preference (English / සිංහල / தமிழ்), format, or topics"
                      value={wsForm.notes}
                      onChange={(e) => setWsForm({ ...wsForm, notes: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Request workshop
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Donate to us */}
      <section className="section section-soft" id="contact-donate">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Donate to us</span>
            <h2>Your Support Can Make a Difference.</h2>
            <p style={{ fontWeight: 600, color: 'var(--primary)' }}>
              Give Hope. Support Well-being. Create Change.
            </p>
            <p>
              Every meaningful initiative needs people who believe in its purpose. Your generosity
              can help Sanasuma Foundation expand mental well-being awareness, develop educational
              resources, organise community programmes and make reliable information more
              accessible. Your contribution, regardless of its size, can help us reach individuals,
              empower communities and build a society where mental well-being receives the
              attention it deserves.
            </p>
          </div>

          <div className="grid grid-2" style={{ gap: '1.75rem', alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: '1.35rem' }}>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <ShieldCheck size={20} color="var(--primary)" />
                  <h3 style={{ marginBottom: 0 }}>Transparency &amp; Accountability</h3>
                </div>
                <p>
                  We believe that every contribution comes with a responsibility. At Sanasuma
                  Foundation, we are committed to maintaining transparency and accountability in the
                  way donations and financial resources are managed.
                </p>
                <p>
                  We publish an Annual Financial Report every year, providing an overview of our
                  income, expenditure and how funds are allocated towards our initiatives and
                  programmes. These reports will be made publicly accessible through our website,
                  allowing donors, partners and the wider community to understand how their
                  contributions make a difference.
                </p>
                <p style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: 0 }}>
                  We believe in making every contribution count and every transaction accountable.
                </p>
              </div>

              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Landmark size={20} color="var(--primary)" />
                  <h3 style={{ marginBottom: 0 }}>Bank transfer details</h3>
                </div>
                <div style={{ display: 'grid', gap: '0.55rem' }}>
                  {[
                    ['Bank name', 'To be added'],
                    ['Account name', 'Sanasuma Foundation'],
                    ['Account number', 'To be added'],
                    ['Branch', 'To be added'],
                    ['Branch code', 'To be added'],
                    ['Reference', 'To be added'],
                  ].map(([label, val]) => (
                    <div
                      key={label}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        padding: '0.55rem 0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--surface-soft)',
                        fontSize: '0.91rem',
                      }}
                    >
                      <span style={{ color: 'var(--ink-muted)' }}>{label}</span>
                      <strong
                        style={{
                          color: val === 'To be added' ? 'var(--ink-light)' : 'var(--ink)',
                          fontWeight: 600,
                        }}
                      >
                        {val}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: '1.75rem' }}>
              <h3>Upload your payment receipt</h3>
              {donateSent ? (
                <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', background: 'var(--success-soft)' }}>
                  <Heart size={20} color="var(--success)" style={{ marginBottom: '0.4rem' }} />
                  <p style={{ color: 'var(--ink)', marginBottom: '0.75rem' }}>
                    Thank you for supporting Sanasuma Foundation. Your receipt details have been
                    recorded (preview).
                  </p>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => setDonateSent(false)}
                  >
                    Upload another receipt
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDonateSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="don-name">
                      Full name
                    </label>
                    <input
                      id="don-name"
                      className="input"
                      required
                      value={donateForm.name}
                      onChange={(e) => setDonateForm({ ...donateForm, name: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="don-email">
                        Email address (optional)
                      </label>
                      <input
                        id="don-email"
                        type="email"
                        className="input"
                        value={donateForm.email}
                        onChange={(e) => setDonateForm({ ...donateForm, email: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="don-phone">
                        Phone number (optional)
                      </label>
                      <input
                        id="don-phone"
                        type="tel"
                        className="input"
                        value={donateForm.phone}
                        onChange={(e) => setDonateForm({ ...donateForm, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="grid grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="don-amount">
                        Donation amount
                      </label>
                      <input
                        id="don-amount"
                        className="input"
                        required
                        placeholder="e.g., LKR 2,500"
                        value={donateForm.amount}
                        onChange={(e) => setDonateForm({ ...donateForm, amount: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="don-date">
                        Date of transfer
                      </label>
                      <input
                        id="don-date"
                        type="date"
                        className="input"
                        required
                        value={donateForm.date}
                        onChange={(e) => setDonateForm({ ...donateForm, date: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <span className="form-label">Payment receipt</span>
                    <label
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        padding: '0.65rem 1rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1.5px dashed var(--border-strong)',
                        cursor: 'pointer',
                        background: 'var(--surface-soft)',
                      }}
                    >
                      <Paperclip size={16} color="var(--primary)" />
                      <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>＋ Attachment</span>
                      <span style={{ fontSize: '0.84rem', color: 'var(--ink-light)' }}>
                        {donateForm.receiptName || 'No file chosen'}
                      </span>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        style={{ display: 'none' }}
                        onChange={(e) =>
                          setDonateForm({
                            ...donateForm,
                            receiptName: e.target.files?.[0]?.name || '',
                          })
                        }
                      />
                    </label>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="don-msg">
                      Message (optional)
                    </label>
                    <textarea
                      id="don-msg"
                      className="textarea"
                      value={donateForm.message}
                      onChange={(e) => setDonateForm({ ...donateForm, message: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Submit receipt
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Volunteer with us */}
      <section className="section" id="contact-volunteer">
        <div className="container">
          <div className="grid grid-2" style={{ gap: '2rem', alignItems: 'start' }}>
            <div>
              <span className="eyebrow">Volunteer with us</span>
              <h2>Be the Reason Someone Feels Supported.</h2>
              <p style={{ fontWeight: 600, color: 'var(--primary)' }}>
                Your Time. Your Skills. Your Impact.
              </p>
              <p>
                Positive change doesn&rsquo;t happen through one person alone. It grows when people
                come together with compassion, understanding and a shared purpose.
              </p>
              <p>
                At Sanasuma Foundation, we welcome passionate individuals who believe in building a
                mentally healthier society. Whether you are a student, professional, creative
                individual or someone who simply wants to make a difference, there is a place for
                you in our journey.
              </p>
              <p style={{ marginBottom: 0 }}>
                You don&rsquo;t need to be a mental health professional to contribute. Your skills,
                creativity, time and commitment can help us reach more people and create meaningful
                change.
              </p>
            </div>

            <div className="card" style={{ padding: '1.75rem' }}>
              {volSent ? (
                <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', background: 'var(--success-soft)' }}>
                  <CheckCircle2 size={20} color="var(--success)" style={{ marginBottom: '0.4rem' }} />
                  <h3>Thank you for stepping forward</h3>
                  <p>Your volunteer profile has been recorded (preview).</p>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => setVolSent(false)}
                  >
                    Edit or submit again
                  </button>
                </div>
              ) : (
                <form onSubmit={handleVolSubmit}>
                  <div className="grid grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="vol-name">
                        Full name
                      </label>
                      <input
                        id="vol-name"
                        className="input"
                        required
                        value={volForm.name}
                        onChange={(e) => setVolForm({ ...volForm, name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="vol-email">
                        Email address
                      </label>
                      <input
                        id="vol-email"
                        type="email"
                        className="input"
                        required
                        value={volForm.email}
                        onChange={(e) => setVolForm({ ...volForm, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="vol-phone">
                        Contact number
                      </label>
                      <input
                        id="vol-phone"
                        type="tel"
                        className="input"
                        required
                        value={volForm.phone}
                        onChange={(e) => setVolForm({ ...volForm, phone: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="vol-age">
                        Age
                      </label>
                      <input
                        id="vol-age"
                        type="number"
                        min="16"
                        max="100"
                        className="input"
                        value={volForm.age}
                        onChange={(e) => setVolForm({ ...volForm, age: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="vol-skill">
                      Skills &amp; experience (add up to 5)
                    </label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <input
                        id="vol-skill"
                        className="input"
                        placeholder="e.g., Sinhala writing, Graphic design, Event logistics"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            addSkill();
                          }
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={addSkill}
                        disabled={skills.length >= 5}
                      >
                        <Plus size={16} /> Add
                      </button>
                    </div>
                    {skills.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.6rem' }}>
                        {skills.map((s) => (
                          <span key={s} className="badge badge-primary">
                            {s}
                            <button
                              type="button"
                              aria-label={`Remove ${s}`}
                              onClick={() => setSkills((prev) => prev.filter((item) => item !== s))}
                              style={{
                                border: 'none',
                                background: 'transparent',
                                cursor: 'pointer',
                                color: 'inherit',
                                padding: 0,
                                display: 'inline-flex',
                              }}
                            >
                              <X size={13} />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <span className="form-label">CV / Portfolio (optional)</span>
                    <label
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        padding: '0.65rem 1rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1.5px dashed var(--border-strong)',
                        cursor: 'pointer',
                        background: 'var(--surface-soft)',
                      }}
                    >
                      <FileText size={16} color="var(--primary)" />
                      <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>＋ Attach file</span>
                      <span style={{ fontSize: '0.84rem', color: 'var(--ink-light)' }}>
                        {volForm.cvName || 'No file chosen'}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,image/*"
                        style={{ display: 'none' }}
                        onChange={(e) =>
                          setVolForm({
                            ...volForm,
                            cvName: e.target.files?.[0]?.name || '',
                          })
                        }
                      />
                    </label>
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Apply to volunteer
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
