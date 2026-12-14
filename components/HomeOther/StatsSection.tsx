'use client';

import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { LANDING_STATS } from '@/json/academyData';
import { StatItem } from '@/typescript/interface/course.interface';

export function StatsSection() {
  const { t } = useTranslation();
  const gridRef = useRef<HTMLDivElement | null>(null);
  const pausedUntilRef = useRef<number>(0);

  const rawStats = t('stats.items', { returnObjects: true });
  const stats = Array.isArray(rawStats) ? (rawStats as StatItem[]) : LANDING_STATS;

  const scrollByCard = (direction: -1 | 1) => {
    const grid = gridRef.current;
    if (!grid) return;
    const firstCard = grid.querySelector('.stat-card') as HTMLElement | null;
    const step = (firstCard?.getBoundingClientRect().width || 240) + 12;
    grid.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const interval = setInterval(() => {
      if (Date.now() < pausedUntilRef.current) return;
      if (grid.matches(':hover') || grid.matches(':active')) return;
      const maxScroll = grid.scrollWidth - grid.clientWidth;
      if (maxScroll <= 0) return;
      const firstCard = grid.querySelector('.stat-card') as HTMLElement | null;
      const step = (firstCard?.getBoundingClientRect().width || 240) + 12;

      if (grid.scrollLeft >= maxScroll - 10) {
        grid.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        grid.scrollBy({ left: step, behavior: 'smooth' });
      }
    }, 3000);

    const handleScroll = () => {
      pausedUntilRef.current = Date.now() + 3000;
    };

    grid.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearInterval(interval);
      grid.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="stats-section">
      <div className="wrap">
        <div className="dark-stats-shell">
          <div className="stats-header">
            <p className="eyebrow">{t('stats.eyebrow')}</p>
            <h2 style={{ fontSize: '2.6rem' }}>{t('stats.title')}</h2>
            <p
              style={{
                maxWidth: 620,
                margin: '0 auto 32px',
                color: 'rgba(255,255,255,0.75)',
              }}
            >
              {t('stats.subtitle')}
            </p>
          </div>

          <div className="stats-wrapper">
            <button
              type="button"
              className="stats-arrow left"
              aria-label="Previous"
              onClick={() => scrollByCard(-1)}
            >
              &#10094;
            </button>
            <button
              type="button"
              className="stats-arrow right"
              aria-label="Next"
              onClick={() => scrollByCard(1)}
            >
              &#10095;
            </button>

            <div className="stats-grid" ref={gridRef}>
              {stats.map((stat) => {
                const starNote = (stat.starDescription ?? stat.shortDescription)?.trim();
                return (
                  <div key={stat.label} className="card stat stat-card">
                    <h3>
                      {stat.value === 'comments' || stat.value === '💬' ? (
                        <i className="fas fa-comments" aria-hidden="true" />
                      ) : (
                        stat.value
                      )}
                    </h3>
                    <h4>{stat.label}</h4>
                    <p>{stat.description}</p>
                    {starNote ? <p className="stat-star-desc">{starNote}</p> : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
