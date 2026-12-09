// import Link from 'next/link';
// import { ROUTES } from '@/lib/routes';
import { formatInrWithSlash } from '@/lib/validation';
import { CourseDetails } from '@/typescript/interface/course.interface';

export function CourseStickySidebar({ course }: { course: CourseDetails }) {
  return (
    <aside className="cd-sticky">
      <div className="eyebrow">Course Details</div>
      <div className="name">{course.name}</div>
      <div className="price">
        <span className="now">{formatInrWithSlash(course.price)}</span>
        {course.mrp > course.price && <span className="was">{formatInrWithSlash(course.mrp)}</span>}
        <span className="gst">+ GST</span>
      </div>
      <div className="cd-sticky-rows">
        {course.duration && (
          <div className="cd-sticky-row">
            <span>
              <i className="far fa-clock" aria-hidden="true" /> Duration
            </span>
            <strong>{course.duration}</strong>
          </div>
        )}
        <div className="cd-sticky-row">
          <span>
            <i className="fas fa-certificate" aria-hidden="true" /> Certificate
          </span>
          <strong>Included</strong>
        </div>
        <div className="cd-sticky-row">
          <span>
            <i className="fas fa-screwdriver-wrench" aria-hidden="true" /> Format
          </span>
          <strong>Hands-on</strong>
        </div>
      </div>
      <p className="cd-seats">
        <i className="fas fa-fire" aria-hidden="true" /> Limited Seats Available
      </p>
      {/* <Link href={ROUTES.ENROLL} className="cd-btn">
        Enroll Now <i className="fas fa-arrow-right" aria-hidden="true" />
      </Link> */}
    </aside>
  );
}
