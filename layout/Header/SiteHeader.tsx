'use client';

import Link from 'next/link';
import { SITE_CONFIG } from '@/config/site.config';
import { ROUTES } from '@/lib/routes';
import { useModalStore } from '@/zustand/useModalStore';

interface SiteHeaderProps {
  variant?: 'landing' | 'subpage';
}

export function SiteHeader({ variant = 'landing' }: SiteHeaderProps) {
  const openModal = useModalStore((s) => s.openModal);

  if (variant === 'subpage') {
    return (
      <header className="cd-header">
        <div className="container">
          <Link href={ROUTES.HOME} className="cd-brand">
            <img
              src="/epoxy-master-logo.webp"
              alt="Epoxy Master Academy Logo"
              className="site-logo"
            />
            <div>
              <h1>{SITE_CONFIG.name}</h1>
              <p>{SITE_CONFIG.courseTagline}</p>
            </div>
          </Link>
          <div className="cd-actions">
            <div className="lang-tooltip">
              <button type="button" className="btn-icon" aria-label="Change Language">
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </button>
              <span className="tooltip-text">English</span>
            </div>
            <Link href={ROUTES.HOME} className="cd-back">
              <i className="fas fa-arrow-left" aria-hidden="true" /> Back to Home
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="landing-header">
      <div className="wrap header-wrap">
        <Link href={ROUTES.HOME} className="logo-group">
          <img
            src="/epoxy-master-logo.webp"
            alt="Epoxy Master Academy Logo"
            className="site-logo"
          />
          <div className="logo-text">
            <span className="title">{SITE_CONFIG.name}</span>
            <span className="subtitle">{SITE_CONFIG.tagline}</span>
          </div>
        </Link>

        <div className="nav-actions-wrapper">
          <div className="nav-group">
            <a href={ROUTES.CONTACT} className="btn btn-outline">
              Careers
            </a>
            <button type="button" className="btn btn-dark" onClick={() => openModal()}>
              JOIN EPOXY MASTER
            </button>
          </div>

          <div className="lang-tooltip">
            <button type="button" className="btn-icon" aria-label="Change Language">
              <svg
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </button>
            <span className="tooltip-text">English</span>
          </div>
        </div>
      </div>
    </header>
  );
}
