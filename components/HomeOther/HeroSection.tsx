'use client';

import { useTranslation } from 'react-i18next';
import { SITE_CONFIG } from '@/config/site.config';
import { MARQUEE_STRIP } from '@/json/academyData';
import assets from '@/json/assets';

export function HeroSection() {
  const { t } = useTranslation();
  const translatedMarquee = t('hero.marquee', { returnObjects: true });
  const marqueeItems = Array.isArray(translatedMarquee)
    ? (translatedMarquee as string[])
    : MARQUEE_STRIP;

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
            {t('hero.chatWithUs')}
          </a>
          {/* <button type="button" className="btn btn-yellow" onClick={() => window.open(`https://epoxymasteracademy.com/service-request`, "_blank")}>
            Request Service
          </button> */}
        </div>
      </div>

      <div className="strip">
        <div>
          {[0, 1].map((dup) =>
            marqueeItems.map((label) => <span key={`${dup}-${label}`}>{label}</span>),
          )}
        </div>
      </div>
    </section>
  );
}
