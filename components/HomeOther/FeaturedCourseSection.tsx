'use client';

import Link from 'next/link';
import { useFeaturedCourseQuery } from '@/api/course/course.hooks';
import { FEATURED_COURSE_FALLBACK } from '@/json/academyData';
import { buildEnrollUrl, ROUTES } from '@/lib/routes';
import { formatInrWithSlash } from '@/lib/validation';

export function FeaturedCourseSection() {
  const { data } = useFeaturedCourseQuery();
  const course = data || FEATURED_COURSE_FALLBACK;

  const visibleTopics = course.included.slice(0, 8);
  const extraCount = Math.max(0, course.included.length - visibleTopics.length);
  const enrollUrl = buildEnrollUrl({
    course: course.name,
    fee: course.price,
    duration: course.duration,
  });

  return (
    <div className="featured-course-card">
      <div className="fc-header">
        <span className="fc-badge">{course.kicker.toUpperCase()}</span>
        <h3 className="fc-title">{course.name}</h3>

        <div className="fc-pricing">
          {course.mrp > course.price && (
            <span className="fc-old-price">{formatInrWithSlash(course.mrp)}</span>
          )}
          <span className="fc-new-price">{formatInrWithSlash(course.price)}</span>
          <span className="fc-gst">+ GST</span>
        </div>

        <div className="fc-duration">
          <strong>Duration:</strong> {course.duration}
        </div>
      </div>

      <div className="fc-body">
        <div className="fc-section">
          <h4 className="fc-section-title">Plan Highlights</h4>
          <ul className="fc-list highlight-list">
            {course.highlights.map((item) => (
              <li key={item}>➤ {item}</li>
            ))}
          </ul>
        </div>

        <div className="fc-section">
          <h4 className="fc-section-title">Topics:</h4>
          <ul className="fc-list topic-list">
            {visibleTopics.map((topic) => (
              <li key={topic}>
                <span className="check-icon">✓</span>
                <span>{topic}</span>
              </li>
            ))}
            {extraCount > 0 && <li className="more-topics">+ {extraCount} more topics</li>}
          </ul>
        </div>
      </div>

      <div className="fc-footer">
        <Link href={ROUTES.COURSE} className="btn fc-btn-view">
          View Course →
        </Link>
        <Link href={enrollUrl} className="btn fc-btn-enroll">
          Enroll Now
        </Link>
      </div>
    </div>
  );
}
