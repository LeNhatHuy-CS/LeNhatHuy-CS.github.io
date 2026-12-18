import { skills } from '../data.js';

export default function Skills({ activeSkill, onToggleSkill }) {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>Technical Toolkit</h2>
            <p className="section-subtitle">
              Click any highlighted technology below to filter the Projects section directly to work that uses it.
            </p>
          </div>
        </div>

        <div className="skills-matrix">
          {skills.map((group) => (
            <div key={group.group} className="skill-row">
              <div className="skill-label">{group.group}</div>
              <div className="skill-values">
                {group.items.map((item) =>
                  item.skillToken ? (
                    <button
                      key={item.label}
                      className="skill-filter-chip"
                      type="button"
                      aria-pressed={activeSkill === item.skillToken}
                      onClick={() => onToggleSkill(item.skillToken)}
                    >
                      {item.label}
                    </button>
                  ) : (
                    <span key={item.label} className="tech-chip skill-static-chip">
                      {item.label}
                    </span>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
