// import Link from 'next/link';
import { COURSE_PAGE_BENEFITS } from '@/json/academyData';
// import { buildEnrollUrl, ROUTES } from '@/lib/routes';
import { CourseDetails } from '@/typescript/interface/course.interface';

const ICON_CLASS_MAP = {
  tools: 'fas fa-screwdriver-wrench',
  layers: 'fas fa-layer-group',
  briefcase: 'fas fa-briefcase',
  shield: 'fas fa-shield-halved',
} as const;

export function CourseBenefitsAndCta({ course }: { course: CourseDetails }) {
  /* const enrollUrl = buildEnrollUrl({
    course: course.name,
    fee: course.price,
    duration: course.duration,
  }); */

  return (
    <>
      {course.preview && (
        <section className="cd-showcase">
          <div>
            <span className="eyebrow">Course preview</span>
            <h3>See what you’ll learn</h3>
            <p>Watch a short preview of the training before you enroll.</p>
            <div className="cd-showcase-meta">
              <span>
                <i className="far fa-clock" aria-hidden="true" /> {course.duration}
              </span>
              <span>
                <i className="fas fa-certificate" aria-hidden="true" /> Certificate
              </span>
            </div>
            {/* <Link href={ROUTES.ENROLL} className="cd-showcase-cta">
              Enroll Now <i className="fas fa-arrow-right" aria-hidden="true" />
            </Link> */}
          </div>
          <div className="cd-showcase-media">
            <div className="cd-preview-frame">
              <iframe
                src={`https://www.youtube.com/embed/${course.preview}`}
                title="Course preview"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      )}

      <section className="cd-benefits">
        <span className="eyebrow">Why Train With Us</span>
        <h3>Built for Real-World Results</h3>
        <div className="cd-benefits-grid">
          {COURSE_PAGE_BENEFITS.map((benefit) => (
            <article key={benefit.title} className="cd-benefit">  
              <div className="ic">
                <i className={ICON_CLASS_MAP[benefit.iconKey]} aria-hidden="true" />
              </div>
              <h4>{benefit.title}</h4>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cd-final">
        <h3>Ready to Transform Your Career?</h3>
        <p>Join a trusted epoxy training academy and turn craft into a thriving business.</p>
        {/* <Link href={enrollUrl} className="cd-btn">
          Get Started Now <i className="fas fa-arrow-right" aria-hidden="true" />
        </Link> */}
      </section>
    </>
  );
}
