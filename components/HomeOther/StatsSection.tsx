'use client';

import { useEffect, useRef } from 'react';
import { LANDING_STATS } from '@/json/academyData';

export function StatsSection() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const pausedUntilRef = useRef<number>(0);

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
            <p className="eyebrow">INTRODUCING</p>
            <h2 style={{ fontSize: '2.6rem' }}>EPOXY MASTER</h2>
            <p
              style={{
                maxWidth: 620,
                margin: '0 auto 32px',
                color: 'rgba(255,255,255,0.75)',
              }}
            >
              A complete step-by-step training course for building a profitable coatings business
              from the ground up.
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
              {LANDING_STATS.map((stat) => (
                <div key={stat.label} className="card stat stat-card">
                  <h3>{stat.value}</h3>
                  <h4>{stat.label}</h4>
                  <p>{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
