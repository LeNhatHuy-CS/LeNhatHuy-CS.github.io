import { useState } from 'react';
import { projects } from '../data.js';
import RichText from '../utils/RichText.jsx';

const FILTERS = [
  { id: 'all', label: 'All (3)' },
  { id: 'cv', label: 'Vision & XAI (2)' },
  { id: 'nlp', label: 'NLP & RAG (1)' },
];

export function matchesProject(project, category, searchQuery, activeSkill) {
  const catMatch = category === 'all' || project.category === category;
  const hay = [
    project.tags,
    project.title,
    project.summary,
    project.tech.join(' '),
    project.bullets.join(' '),
  ]
    .join(' ')
    .toLowerCase();

  const q = searchQuery.trim().toLowerCase();
  const queryMatch = !q || hay.includes(q);
  const skillMatch = !activeSkill || hay.includes(activeSkill.toLowerCase());
  return catMatch && queryMatch && skillMatch;
}

export default function Projects({
  category,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  activeSkill,
  onClearFilters,
  onInspect,
}) {
  const [explorerTab, setExplorerTab] = useState('metrics');
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const visibleProjects = projects.filter((p) =>
    matchesProject(p, category, searchQuery, activeSkill),
  );
  const featured = visibleProjects.find((p) => p.featured);
  const gridProjects = visibleProjects.filter((p) => !p.featured);
  const activeFilterSummary = [activeSkill, searchQuery.trim()].filter(Boolean).join(' + ');

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>Selected AI &amp; Engineering Projects</h2>
            <p className="section-subtitle">
              Three core projects across explainable medical Computer Vision and Vietnamese legal NLP/RAG. Filter, search stack, or click Inspect architecture.
            </p>
          </div>
        </div>

        <div className="project-controls">
          <div className="filter-group" role="group" aria-label="Filter projects by category">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                className="filter-btn"
                type="button"
                aria-pressed={category === f.id}
                onClick={() => onSelectCategory(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="search-wrap">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              className="search-input"
              id="projectSearch"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search stack (PyTorch, RAG, EBM...)"
              aria-label="Filter projects by stack or keyword"
            />
          </div>
        </div>

        {activeFilterSummary && (
          <div className="active-skill-banner" id="activeSkillBanner">
            <span>
              Filtering projects matching: <strong>{activeFilterSummary}</strong>
            </span>
            <button className="clear-skill-btn" type="button" onClick={onClearFilters}>
              Clear filter
            </button>
          </div>
        )}

        {featured && (
          <article className="featured-project">
            <div>
              <div className="project-kicker">{featured.kicker}</div>
              <div className="project-title-row">
                <h3 className="project-title">{featured.title}</h3>
                <a className="repo-pill" href={featured.repoUrl} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
              <p className="project-desc">{featured.summary}</p>
              <ul className="bullet-list">
                {featured.bullets.map((b) => (
                  <li key={b}>
                    <RichText text={b} />
                  </li>
                ))}
              </ul>
              <div className="card-footer-actions">
                <div className="tech-row">
                  {featured.tech.map((t) => (
                    <span key={t} className="tech-chip">
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  className="inspect-btn"
                  type="button"
                  onClick={(e) => onInspect(featured.id, e.currentTarget)}
                >
                  Inspect architecture
                </button>
              </div>
            </div>

            <div className="explorer-box">
              <div className="explorer-tabs" role="tablist" aria-label="DermaXAI interactive view">
                <button
                  className="explorer-tab"
                  type="button"
                  role="tab"
                  aria-selected={explorerTab === 'metrics'}
                  onClick={() => setExplorerTab('metrics')}
                >
                  Validation &amp; Harm Comparison
                </button>
                <button
                  className="explorer-tab"
                  type="button"
                  role="tab"
                  aria-selected={explorerTab === 'pipeline'}
                  onClick={() => setExplorerTab('pipeline')}
                >
                  How GA-ECBM Works
                </button>
              </div>

              {explorerTab === 'metrics' ? (
                <div className="bar-chart">
                  {featured.bars.map((bar) => (
                    <div key={bar.label}>
                      <div className="bar-row-label">
                        <span>{bar.label}</span>
                        <strong>{bar.value}</strong>
                      </div>
                      <div className="bar-track">
                        <div
                          className={`bar-fill${bar.tone === 'good' ? ' is-good' : bar.tone === 'bad' ? ' is-bad' : ''}`}
                          style={{ width: bar.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="step-list">
                  {featured.pipelineSteps.map((step, idx) => {
                    const expanded = activeStepIdx === idx;
                    return (
                      <button
                        key={step.title}
                        className="step-btn"
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setActiveStepIdx(idx)}
                      >
                        <span className="step-btn-title">
                          <span>{step.title}</span>
                          <span>{step.step}</span>
                        </span>
                        {expanded && <span className="step-btn-detail">{step.detail}</span>}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </article>
        )}

        {gridProjects.length > 0 && (
          <div className="project-grid">
            {gridProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div>
                  <div className="project-period">{project.period}</div>
                  <div className="project-title-row">
                    <h3 className="project-title">{project.title}</h3>
                    <a className="repo-pill" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  </div>
                  <p className="project-desc">{project.summary}</p>
                  <ul className="bullet-list">
                    {project.bullets.map((b) => (
                      <li key={b}>
                        <RichText text={b} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card-footer-actions">
                  <div className="tech-row">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    className="inspect-btn"
                    type="button"
                    onClick={(e) => onInspect(project.id, e.currentTarget)}
                  >
                    Inspect architecture
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {visibleProjects.length === 0 && (
          <div className="empty-state" id="emptyState">
            <p>
              No projects matched that combination.{' '}
              <button className="clear-skill-btn" type="button" onClick={onClearFilters}>
                Reset project filters
              </button>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
