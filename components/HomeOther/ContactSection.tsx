'use client';

import { SITE_CONFIG } from '@/config/site.config';
// import { useModalStore } from '@/zustand/useModalStore';

export function ContactSection() {
  // const openModal = useModalStore((s) => s.openModal);
  const cleanPhone = SITE_CONFIG.phone.replace(/\s+/g, '');

  return (
    <section id="contact" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="contact-shell">
          <div className="contact-content">
            <p className="eyebrow" style={{ color: 'var(--accent)' }}>
              GET IN TOUCH
            </p>
            <h3 style={{ fontSize: '2rem', marginBottom: 16, color: '#fff' }}>Let’s Talk Epoxy</h3>
            <p style={{ opacity: 0.85, marginBottom: 24 }}>
              Questions about a course, materials, or a project on site? Reach out any way you
              like.
            </p>
            <div className="hero-btns contact-btns">
              <a
                className="btn btn-wa"
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-whatsapp" aria-hidden="true" /> Chat on WhatsApp
              </a>
              <a
                className="btn btn-yellow"
                href={SITE_CONFIG.serviceCallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fas fa-clipboard-list" aria-hidden="true" /> Request a Service Callback
              </a>
              {/* <button type="button" className="btn btn-yellow" onClick={() => openModal()}>
                Request a Callback
              </button> */}
            </div>
          </div>

          <div className="contact-cards">
            <a
              className="contact-card"
              href={`https://maps.google.com/?q=${encodeURIComponent(SITE_CONFIG.address)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <small>Visit us</small>
              {SITE_CONFIG.address}
            </a>
            <a className="contact-card" href={`tel:${cleanPhone}`}>
              <small>Call us</small>
              {SITE_CONFIG.phone}
            </a>
            <a className="contact-card" href={`mailto:${SITE_CONFIG.email}`}>
              <small>Email us</small>
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
