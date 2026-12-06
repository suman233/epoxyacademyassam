import Link from 'next/link';
import { SITE_CONFIG } from '@/config/site.config';
import { FOOTER_LINKS } from '@/json/academyData';

export function SiteFooter() {
  const cleanPhone = SITE_CONFIG.phone.replace(/\s+/g, '');

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="links">
          {FOOTER_LINKS.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <p>
          For any inquiry, Helpline: <a href={`tel:${cleanPhone}`}>{SITE_CONFIG.phone}</a>
        </p>
        <p>
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </p>
        <p className="small">
          <b>DISCLAIMER</b>
          <br />
          Any results or earnings figures shown are personal results of the individuals referenced
          and are not typical. Your results will vary based on background, experience, and
          commitment.
        </p>
      </div>
    </footer>
  );
}
