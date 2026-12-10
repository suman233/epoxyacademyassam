import { SITE_CONFIG } from '@/config/site.config';
import assets from '@/json/assets';

export function ShopBannerSection() {
  return (
    <section className="shop">
      <div className="shop-bg">
        <img src={assets.footerAbove} alt="Epoxy Master Academy Products" />
        <div className="shop-overlay" />
      </div>
      <div className="wrap shop-content">
        {/* <h3 style={{ fontSize: '2rem' }}>Everything you need to start coating</h3> */}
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
