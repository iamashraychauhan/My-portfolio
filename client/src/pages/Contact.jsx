import { useState } from 'react';
import { api } from '../api';
import { profile } from '../data/profile';
import PageHead from '../components/PageHead';
import Socials from '../components/Socials';
import Reveal from '../components/Reveal';

const EMPTY = { name: '', email: '', subject: '', budget: '', message: '', website: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      await api('/contact', { method: 'POST', body: form });
      setStatus('sent');
      setForm(EMPTY);
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  return (
    <>
      <PageHead kicker="Contact" title={<>Let's <span className="hl hl-pink">talk</span> ✌️</>}>
        Have a project, a role or just want to say hi? Drop a message and I'll get back to you soon.
      </PageHead>

      <section className="wrap contact-grid">
        <Reveal className="contact-info">
          <a href={`mailto:${profile.email}`} className="card info-card card-yellow">
            <span className="info-emoji">✉️</span>
            <div><span className="muted small">Email</span><b>{profile.email}</b></div>
          </a>
          {profile.phone && (
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="card info-card card-teal">
              <span className="info-emoji">📞</span>
              <div><span className="muted small">Phone</span><b>{profile.phone}</b></div>
            </a>
          )}
          <div className="card info-card card-pink">
            <span className="info-emoji">📍</span>
            <div><span className="muted small">Based in</span><b>{profile.location}</b></div>
          </div>
          <div className="card">
            <span className="muted small">Find me online</span>
            <Socials big />
          </div>
        </Reveal>

        <Reveal delay={100} className="card form-card">
          {status === 'sent' ? (
            <div className="sent">
              <span className="sent-emoji">🎉</span>
              <h2>Message sent!</h2>
              <p>Thanks for reaching out. I'll reply as soon as I can.</p>
              <button className="btn" onClick={() => setStatus('idle')}>Send another</button>
            </div>
          ) : (
            <form onSubmit={submit} className="form">
              <div className="form-row">
                <label>Your name<input className="input" required maxLength={100} value={form.name} onChange={set('name')} placeholder="Jane Doe" /></label>
                <label>Email<input className="input" type="email" required value={form.email} onChange={set('email')} placeholder="jane@company.com" /></label>
              </div>
              <div className="form-row">
                <label>Subject<input className="input" maxLength={150} value={form.subject} onChange={set('subject')} placeholder="Job opportunity / project" /></label>
                <label>Type
                  <select className="input" value={form.budget} onChange={set('budget')}>
                    <option value="">Choose one</option>
                    <option>Full-time role</option>
                    <option>Internship</option>
                    <option>Freelance project</option>
                    <option>Collaboration</option>
                    <option>Just saying hi</option>
                  </select>
                </label>
              </div>
              <label>Message<textarea className="input" required rows="6" maxLength={5000} value={form.message} onChange={set('message')} placeholder="Tell me a little about it…" /></label>
              {/* honeypot: hidden from people, catches bots */}
              <input className="hp" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} aria-hidden="true" />
              {error && <p className="alert">{error}</p>}
              <button className="btn btn-pink big" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message 🚀'}</button>
            </form>
          )}
        </Reveal>
      </section>
    </>
  );
}
