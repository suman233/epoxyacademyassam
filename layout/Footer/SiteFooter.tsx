import Link from 'next/link';
import { FOOTER_LINKS } from '@/json/academyData';

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    iconClass: 'fab fa-facebook-f',
    className: 'social-facebook',
    url: 'https://www.facebook.com/share/1A6VBdAufn/',
  },
  {
    name: 'Instagram',
    iconClass: 'fab fa-instagram',
    className: 'social-instagram',
    url: 'https://www.instagram.com/epoxy_master_pvt_ltd?knvt=NDhramtxZzk2YThu',
  },
  {
    name: 'YouTube',
    iconClass: 'fab fa-youtube',
    className: 'social-youtube',
    url: 'https://youtube.com/@epoxymasterkolkata6079?si=d2ZI1-VD3S91Rugy',
  },
  {
    name: 'Pinterest',
    iconClass: 'fab fa-pinterest-p',
    className: 'social-pinterest',
    url: 'https://pin.it/qKlPtPAcC',
  },
  {
    name: 'WhatsApp',
    iconClass: 'fab fa-whatsapp',
    className: 'social-whatsapp',
    url: 'https://wa.me/919083189505',
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer footer-new">
      <div className="footer-container">
        <div className="footer-links">
          {FOOTER_LINKS.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footer-social" aria-label="Follow Epoxy Master on social media">
          <span className="footer-social-title">Follow us</span>
          <div className="footer-social-icons">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`footer-social-link ${item.className}`}
                aria-label={item.name}
                title={item.name}
              >
                <i className={item.iconClass} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <p className="footer-helpline">
          For any inquiry, Helpline No: <a href="tel:+916292023336">6292023336</a>
        </p>

        <p className="copyright">Copyright 2026 Epoxy Products LLC</p>

        <p className="trademark">
          Epoxy Master® is a registered trademark of Epoxy Products LLC.
        </p>

        <h4 className="footer-disclaimer-title">DISCLAIMER</h4>

        <p className="footer-small">*After Initial Payment. Terms Apply.</p>

        <p className="footer-desc">
          Any results or sales figures stated on this page and in the training are the personal
          results of the individuals referenced. Please understand our results are not typical, we
          are not implying you will achieve similar results, or even create any earnings for
          yourself. We are using these references for example purposes only. Your results will
          vary and depend on many deciding factors, such as (but not limited to), your
          background, experience, and commitment. All business entails risk as well as huge effort
          and action. If you&rsquo;re not willing to accept that, please DO NOT SIGN UP FOR THIS
          TRAINING.
        </p>

        <p className="footer-credit">
          &copy; 2024 Epoxy Master. All rights reserved. | Developed by{' '}
          <a
            href="#"
            className="developer-link"
          >
            <span className="dev-epoxy">Epoxy</span>{' '}
            <span className="dev-master">Master Team</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
