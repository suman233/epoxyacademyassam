// import Link from 'next/link';
// import { ROUTES } from '@/lib/routes';
import { formatInrWithSlash } from '@/lib/validation';
import { CourseDetails } from '@/typescript/interface/course.interface';

export function CourseHero({ course }: { course: CourseDetails }) {
  const discount =
    course.mrp > 0 ? Math.round((1 - course.price / course.mrp) * 100) : 0;

  return (
    <section className="cd-hero">
      <div className="container">
        <div className="cd-hero-grid">
          <div>
            {course.kicker && (
              <span className="cd-kicker">
                <i className="fas fa-certificate" aria-hidden="true" /> {course.kicker}
              </span>
            )}
            <h2 className="cd-title">{course.name}</h2>
            <p className="cd-subtitle">{course.subtitle}</p>
            <div className="cd-hero-meta">
              <span className="cd-rating" aria-label="Course rating">
                <span className="stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <i key={idx} className="fas fa-star" aria-hidden="true" />
                  ))}
                </span>
                <b>{course.rating}</b>
              </span>
              {course.duration && (
                <span className="cd-hero-chip">
                  <i className="far fa-clock" aria-hidden="true" /> {course.duration}
                </span>
              )}
              <span className="cd-hero-chip">
                <i className="fas fa-graduation-cap" aria-hidden="true" /> Certificate on completion
              </span>
            </div>
          </div>

          <aside className="cd-price-card" aria-label="Course offer">
            <div className="label">Enrollment Fee</div>
            {course.mrp > course.price && <div className="mrp">{formatInrWithSlash(course.mrp)}</div>}
            <div className="price">{formatInrWithSlash(course.price)}</div>
            <div className="gst">+ GST</div>
            {discount > 0 && (
              <div className="cd-off-tag">
                <i className="fas fa-tags" aria-hidden="true" /> {discount}% OFF
              </div>
            )}
            <div className="cd-limited">
              <i className="far fa-hourglass-half" aria-hidden="true" /> Limited-time offer
            </div>
            {/* <Link href={ROUTES.ENROLL} className="cd-btn">
              Enroll Now <i className="fas fa-arrow-right" aria-hidden="true" />
            </Link> */}
          </aside>
        </div>
      </div>
    </section>
  );
}
