export function CourseHighlights({ highlights }: { highlights: string[] }) {
  return (
    <section className="cd-card">
      <div className="cd-section-head">
        <span className="ic">
          <i className="fas fa-star" aria-hidden="true" />
        </span>
        <h3>Key Highlights</h3>
      </div>
      <ul className="cd-highlights">
        {highlights.map((item) => (
          <li key={item}>
            <i className="fas fa-circle-check" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
