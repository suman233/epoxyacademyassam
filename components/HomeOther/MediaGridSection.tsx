'use client';

import { useRef } from 'react';

interface MediaGridSectionProps {
  id?: string;
  eyebrow?: string;
  heading: string;
  placeholderLabel: string;
  count: number;
  items?: string[];
  type: 'video' | 'image';
}

function resolveVideoEmbed(item: string): { src: string; isReel: boolean } {
  const trimmed = item.trim();
  if (trimmed.includes('facebook.com/')) {
    return {
      src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(trimmed)}&show_text=false`,
      isReel: true,
    };
  }
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return { src: trimmed, isReel: false };
  }
  return {
    src: `https://www.youtube.com/embed/${trimmed}`,
    isReel: false,
  };
}

export function MediaGridSection({
  id,
  eyebrow,
  heading,
  placeholderLabel,
  count,
  items = [],
  type,
}: MediaGridSectionProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);

  const scrollByCard = (direction: -1 | 1) => {
    const grid = gridRef.current;
    if (!grid) return;
    const firstCard = grid.querySelector('.video-card') as HTMLElement | null;
    const step = (firstCard?.getBoundingClientRect().width || 280) + 16;
    const maxScroll = grid.scrollWidth - grid.clientWidth;

    if (direction === 1) {
      if (grid.scrollLeft >= maxScroll - 10) {
        grid.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        grid.scrollTo({ left: Math.min(maxScroll, grid.scrollLeft + step), behavior: 'smooth' });
      }
    } else {
      grid.scrollTo({ left: Math.max(0, grid.scrollLeft - step), behavior: 'smooth' });
    }
  };

  return (
    <div className="pro-video-section" style={{ marginTop: 56 }}>
      <div className="center">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h3
          className={eyebrow ? undefined : 'sec'}
          style={{
            fontSize: eyebrow ? '1.8rem' : undefined,
            marginBottom: 32,
            color: 'var(--text)',
          }}
        >
          {heading}
        </h3>
      </div>

      <div className="pro-video-wrapper" id={id}>
        <button
          type="button"
          className="video-arrow left"
          aria-label="Previous"
          onClick={() => scrollByCard(-1)}
        >
          &#10094;
        </button>
        <button
          type="button"
          className="video-arrow right"
          aria-label="Next"
          onClick={() => scrollByCard(1)}
        >
          &#10095;
        </button>

        <div className="pro-video-grid" ref={gridRef}>
          {items.length > 0
            ? items.map((item, idx) => {
                if (type === 'video') {
                  const { src, isReel } = resolveVideoEmbed(item);
                  return (
                    <div
                      key={`${item}-${idx}`}
                      className={`video-card ${isReel ? 'video-card--reel' : ''}`}
                    >
                      <iframe
                        src={src}
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                        title={`${heading} ${idx + 1}`}
                      />
                    </div>
                  );
                }

                return (
                  <div key={`${item}-${idx}`} className="video-card video-card--image">
                    <img
                      src={item}
                      alt={`${heading} ${idx + 1}`}
                      loading="lazy"
                    />
                  </div>
                );
              })
            : Array.from({ length: count }).map((_, idx) => (
                <div key={idx} className="video-card">
                  <div className="video-placeholder">
                    {type === 'video' && placeholderLabel === 'Video'
                      ? `${placeholderLabel} ${idx + 1}`
                      : placeholderLabel}
                  </div>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
}
