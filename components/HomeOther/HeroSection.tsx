'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG } from '@/config/site.config';
import { HERO_SLIDES, MARQUEE_STRIP } from '@/json/academyData';
import { toYoutubeEmbedUrl } from '@/lib/validation';
import { HeroSlide, HeroSlideType } from '@/typescript/interface/hero.interface';

interface HeroSectionProps {
  slides?: HeroSlide[];
}

function resolveSlideType(slide: HeroSlide): HeroSlideType {
  if (slide.type) return slide.type;
  const lower = slide.src.trim().toLowerCase();
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
    return 'youtube';
  }
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(lower)) {
    return 'video';
  }
  return 'image';
}

export function HeroSection({ slides = HERO_SLIDES }: HeroSectionProps) {
  const { t } = useTranslation();
  const translatedMarquee = t('hero.marquee', { returnObjects: true });
  const marqueeItems = Array.isArray(translatedMarquee)
    ? (translatedMarquee as string[])
    : MARQUEE_STRIP;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  const slideCount = slides.length;
  const safeIndex = slideCount > 0 ? activeIndex % slideCount : 0;
  const currentSlide = slides[safeIndex];
  const currentType = currentSlide ? resolveSlideType(currentSlide) : 'image';

  const goTo = useCallback(
    (index: number) => {
      if (slideCount <= 0) return;
      setActiveIndex(((index % slideCount) + slideCount) % slideCount);
    },
    [slideCount],
  );

  const goNext = useCallback(() => {
    goTo(safeIndex + 1);
  }, [goTo, safeIndex]);

  const goPrev = useCallback(() => {
    goTo(safeIndex - 1);
  }, [goTo, safeIndex]);

  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === safeIndex) {
        video.currentTime = 0;
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [safeIndex]);

  useEffect(() => {
    if (slideCount <= 1 || isPaused || currentType === 'video') return;
    const delay = currentType === 'youtube' ? 15000 : 6000;
    const timer = window.setTimeout(goNext, delay);
    return () => window.clearTimeout(timer);
  }, [slideCount, isPaused, currentType, goNext]);

  return (
    <section
      className="hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero-bg" aria-live="polite">
        {slides.map((slide, idx) => {
          const isActive = idx === safeIndex;
          const type = resolveSlideType(slide);

          if (type === 'youtube') {
            const embedUrl = toYoutubeEmbedUrl(slide.src, {
              autoplay: true,
              mute: true,
              playsinline: true,
              rel: 0,
            });
            return (
              <div
                key={slide.id}
                className={`hero-slide hero-slide--youtube${isActive ? ' is-active' : ''}`}
                aria-hidden={!isActive}
              >
                {isActive && embedUrl && (
                  <iframe
                    src={embedUrl}
                    title={slide.alt || `Hero Video ${idx + 1}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                )}
              </div>
            );
          }

          if (type === 'video') {
            return (
              <div
                key={slide.id}
                className={`hero-slide hero-slide--video${isActive ? ' is-active' : ''}`}
                aria-hidden={!isActive}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={slide.src}
                  autoPlay={isActive}
                  muted
                  loop={slideCount === 1}
                  playsInline
                  preload="metadata"
                  onEnded={slideCount > 1 ? goNext : undefined}
                />
              </div>
            );
          }

          return (
            <div
              key={slide.id}
              className={`hero-slide hero-slide--image${isActive ? ' is-active' : ''}`}
              aria-hidden={!isActive}
            >
              <picture>
                {slide.mobileSrc && <source media="(max-width: 768px)" srcSet={slide.mobileSrc} />}
                <img src={slide.src} alt={slide.alt || 'Epoxy Masterclass'} />
              </picture>
            </div>
          );
        })}
      </div>

      {slideCount > 1 && (
        <>
          <button
            type="button"
            className="hero-arrow left"
            aria-label="Previous slide"
            onClick={goPrev}
          >
            &#10094;
          </button>
          <button
            type="button"
            className="hero-arrow right"
            aria-label="Next slide"
            onClick={goNext}
          >
            &#10095;
          </button>
        </>
      )}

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

        {slideCount > 1 && (
          <div className="hero-dots" role="tablist" aria-label="Hero slides">
            {slides.map((slide, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${idx + 1}: ${slide.alt || slide.id}`}
                  className={`hero-dot${isActive ? ' is-active' : ''}`}
                  onClick={() => goTo(idx)}
                />
              );
            })}
          </div>
        )}
      </div>

      <div className="strip">
        <div className="strip-track">
          {[0, 1].map((groupIdx) => (
            <div key={groupIdx} className="strip-group" aria-hidden={groupIdx === 1}>
              {[0, 1].map((dupIdx) =>
                marqueeItems.map((label) => (
                  <span key={`${groupIdx}-${dupIdx}-${label}`}>{label}</span>
                )),
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
