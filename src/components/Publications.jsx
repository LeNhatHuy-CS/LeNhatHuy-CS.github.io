import { publications } from '../data.js';

function Authors({ authors, me }) {
  return authors.map((author, i) => (
    <span key={author}>
      {i > 0 && ', '}
      {author === me ? <strong>{author}</strong> : author}
    </span>
  ));
}

export default function Publications({ onInspect, onCopy }) {
  return (
    <section id="publications" className="section tinted">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 id="research">Research &amp; Submitted Manuscripts</h2>
            <p className="section-subtitle">
              Co-authored submissions evaluating interpretable medical AI and temporal Vietnamese legal retrieval. Click Inspect for pipeline details or copy BibTeX.
            </p>
          </div>
        </div>

        <div className="manuscript-list">
          {publications.map((pub) => (
            <article key={pub.id} className="manuscript-row">
              <div>
                <div className="manuscript-meta">
                  <span className="badge-status">{pub.status}</span>
                  <span className="venue-text">{pub.venue}</span>
                </div>
                <h3 className="manuscript-title">{pub.title}</h3>
                <p className="manuscript-summary">{pub.summary}</p>
                <p className="manuscript-authors">
                  <Authors authors={pub.authors} me={pub.me} />
                </p>
              </div>

              <div className="manuscript-aside">
                {pub.metrics.map((m) => (
                  <div key={m.label} className="metric-pair">
                    <span className="metric-value">{m.value}</span>
                    <span className="metric-label">{m.label}</span>
                  </div>
                ))}

                <div className="aside-actions">
                  <a className="aside-link" href={pub.link.url} target="_blank" rel="noopener noreferrer">
                    {pub.link.label}
                  </a>
                  <button
                    className="inspect-btn"
                    type="button"
                    onClick={(e) => onInspect(pub.id, e.currentTarget)}
                  >
                    Inspect flow
                  </button>
                  <button
                    className="inspect-btn"
                    type="button"
                    onClick={() => onCopy(pub.bibtex, `Copied BibTeX for ${pub.id.toUpperCase()}`)}
                  >
                    Copy BibTeX
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
