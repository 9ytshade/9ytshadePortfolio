import React, { useState } from 'react';

const contactLinks = [
  {
    icon: 'fa-solid fa-phone-volume',
    label: 'Phone',
    value: '+234-814-995-6218',
    href: 'tel:+2348149956218'
  },
  {
    icon: 'fa-solid fa-envelopes-bulk',
    label: 'Email',
    value: 'flynnbright@gmail.com',
    href: 'mailto:flynnbright@gmail.com'
  },
  {
    icon: 'fa-brands fa-github',
    label: 'GitHub',
    value: 'github.com/9ytshade',
    href: 'https://github.com/9ytshade'
  },
  {
    icon: 'fa-brands fa-x-twitter',
    label: 'X / Twitter',
    value: 'x.com/9ytshade',
    href: 'https://x.com/9ytshade'
  },
  {
    icon: 'fa-brands fa-medium',
    label: 'Medium',
    value: '9ytshade.medium.com',
    href: 'https://9ytshade.medium.com/'
  },
  {
    icon: 'fa-brands fa-linkedin-in',
    label: 'LinkedIn',
    value: 'linkedin.com/in/ukpeflynn',
    href: 'https://www.linkedin.com/in/ukpeflynn/'
  }
];

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', contact: '', subject: '', message: '', botcheck: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('flynnbright@gmail.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.location.href = 'mailto:flynnbright@gmail.com';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.botcheck) {
      return;
    }
    setStatus('submitting');

    const contactValue = formData.contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValue);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: 'b38fade7-91a2-4187-91b2-278fee29ff33',
          from_name: formData.name,
          name: formData.name,
          contact: contactValue,
          ...(isEmail ? { email: contactValue, replyto: contactValue } : {}),
          subject: formData.subject,
          message: formData.message,
          botcheck: ''
        })
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setFormData({ name: '', contact: '', subject: '', message: '', botcheck: '' });
        setTimeout(() => setStatus('idle'), 6000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-kicker">Access</div>
        <div className="contact-layout">
          <div className="contact-copy">
            <h2 className="intro">Bring me in where clarity matters.</h2>
            <p>
              Based in Uyo, Nigeria — working globally on frontend builds, GenLayer Web3 protocols,
              technical research, community operations, and training engagements.
            </p>
            <div className="contact-quick-actions">
              <button type="button" className="buttons secondary compact" onClick={handleCopyEmail}>
                <i className={copiedEmail ? 'fa-solid fa-check' : 'fa-regular fa-copy'}></i>
                {copiedEmail ? 'Email Copied' : 'Copy Email'}
              </button>
            </div>
            <div className="contact--links-grid">
              {contactLinks.map((link) => (
                <a className="contact--links" href={link.href} key={link.label} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                  <i className={link.icon} aria-hidden="true"></i>
                  <span>{link.label}</span>
                  <strong>{link.value}</strong>
                </a>
              ))}
            </div>
          </div>

          <form className="contact--form" onSubmit={handleSubmit}>
            <div className="form-header">
              <span>Project Signal</span>
              <h3>Send a concise brief</h3>
            </div>
            <input
              type="text"
              name="botcheck"
              value={formData.botcheck}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="sr-only"
              aria-hidden="true"
            />
            <label className="form--group" htmlFor="form-name">
              <span>Name</span>
              <input type="text" id="form-name" name="name" className="form--control" placeholder="Your name or team" required value={formData.name} onChange={handleChange} />
            </label>
            <label className="form--group" htmlFor="form-contact">
              <span>Email, X, or Telegram</span>
              <input
                type="text"
                id="form-contact"
                name="contact"
                className="form--control"
                placeholder="you@domain.com, @handle, or t.me/handle"
                required
                value={formData.contact}
                onChange={handleChange}
              />
            </label>
            <label className="form--group" htmlFor="form-subject">
              <span>Subject</span>
              <input type="text" id="form-subject" name="subject" className="form--control" placeholder="Protocol build, audit, role, or advisory" required value={formData.subject} onChange={handleChange} />
            </label>
            <label className="form--group" htmlFor="form-message">
              <span>Message</span>
              <textarea id="form-message" name="message" className="form--control" placeholder="Share scope, timeline, and links." required value={formData.message} onChange={handleChange}></textarea>
            </label>
            <button type="submit" className={`buttons primary ${status === 'success' ? 'is-success' : ''}`} disabled={status === 'submitting'}>
              {status === 'idle' && <>Send Message <i className="fa-solid fa-paper-plane" aria-hidden="true"></i></>}
              {status === 'submitting' && <>Sending <i className="fa-solid fa-spinner fa-spin" aria-hidden="true"></i></>}
              {status === 'success' && <>Message Sent <i className="fa-solid fa-check" aria-hidden="true"></i></>}
              {status === 'error' && <>Try Again <i className="fa-solid fa-xmark" aria-hidden="true"></i></>}
            </button>
            <p className={`form-status ${status === 'error' ? 'is-error' : status === 'success' ? 'is-success' : ''}`} role="status" aria-live="polite">
              {status === 'success' && 'Received. I will reply via the contact handle you shared.'}
              {status === 'error' && (
                <>
                  Submission failed. Please retry or email{' '}
                  <a href="mailto:flynnbright@gmail.com">flynnbright@gmail.com</a> directly.
                </>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
