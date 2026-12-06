export function CourseTopics({
  included,
  excluded,
}: {
  included: string[];
  excluded: string[];
}) {
  return (
    <section className="cd-card" aria-label="Course topics">
      <div className="cd-section-head">
        <span className="ic">
          <i className="fas fa-list-check" aria-hidden="true" />
        </span>
        <h3>What You Get</h3>
      </div>

      {included.length > 0 || excluded.length > 0 ? (
        excluded.length > 0 ? (
          <div className="cd-topics">
            <div className="cd-topic-col">
              <h4>
                Included <span className="tag in">In course</span>
              </h4>
              <ul className="cd-topic-list">
                {included.map((topic) => (
                  <li key={topic}>
                    <i className="fas fa-check yes" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="cd-topic-col">
              <h4>
                Not included <span className="tag out">Excluded</span>
              </h4>
              <ul className="cd-topic-list">
                {excluded.map((topic) => (
                  <li key={topic}>
                    <i className="fas fa-xmark no" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="cd-topic-col cd-topic-col--full">
            <h4>
              Included <span className="tag in">In course</span>
            </h4>
            <ul className="cd-topic-list cd-topic-list--cols">
              {included.map((topic) => (
                <li key={topic}>
                  <i className="fas fa-check yes" aria-hidden="true" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        )
      ) : (
        <p className="cd-empty">Course topics will be shared soon.</p>
      )}
    </section>
  );
}
