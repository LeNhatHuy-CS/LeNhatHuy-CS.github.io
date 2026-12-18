import { experience } from '../data.js';
import RichText from '../utils/RichText.jsx';

export default function Experience() {
  return (
    <section id="experience" className="section tinted">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>Experience &amp; Education</h2>
            <p className="section-subtitle">
              Teaching support alongside undergraduate computer science coursework and research.
            </p>
          </div>
        </div>

        <div className="timeline-grid">
          {experience.map((item) => (
            <article key={item.role} className="timeline-card">
              <div className="timeline-period">{item.period}</div>
              <h3>{item.role}</h3>
              <p className="timeline-org">{item.org}</p>
              <ul className="bullet-list">
                {item.points.map((pt) => (
                  <li key={pt}>
                    <RichText text={pt} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
