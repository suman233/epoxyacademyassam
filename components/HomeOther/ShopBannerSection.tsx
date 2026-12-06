import { SITE_CONFIG } from '@/config/site.config';

export function ShopBannerSection() {
  return (
    <section className="shop">
      <div className="wrap">
        <h3 style={{ fontSize: '2rem' }}>Everything you need to start coating</h3>
        <a
          href={SITE_CONFIG.shopUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-yellow"
        >
          Shop Now →
        </a>
      </div>
    </section>
  );
}
