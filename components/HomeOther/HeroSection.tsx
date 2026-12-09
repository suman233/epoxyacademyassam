'use client';

import { SITE_CONFIG } from '@/config/site.config';
import { MARQUEE_STRIP } from '@/json/academyData';
import assets from '@/json/assets';
// import { useModalStore } from '@/zustand/useModalStore';

export function HeroSection() {
  // const openModal = useModalStore((s) => s.openModal);

  return (
    <section className="hero">
      <picture className="hero-bg">
        <source media="(max-width: 768px)" srcSet={assets.heroMobile} />
        <img src={assets.heroDesktop} alt="Epoxy Masterclass" />
      </picture>

      <div className="hero-copy">
        <div className="hero-btns">
          <a
            className="btn btn-wa"
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat with us
          </a>
          {/* <button type="button" className="btn btn-yellow" onClick={() => window.open(`https://epoxymasteracademy.com/service-request`, "_blank")}>
            Request Service
          </button> */}
        </div>
      </div>

      <div className="strip">
        <div>
          {[0, 1].map((dup) =>
            MARQUEE_STRIP.map((label) => <span key={`${dup}-${label}`}>{label}</span>),
          )}
        </div>
      </div>
    </section>
  );
}
