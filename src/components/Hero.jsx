import { profile } from '../data.js';

export default function Hero({ onCopy }) {
  return (
    <section id="about" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="availability-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>

            <h1>{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-summary">{profile.summary}</p>

            <div className="hero-cta-row">
              <a className="btn-primary" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <button
                className="btn-secondary"
                type="button"
                onClick={() => onCopy(profile.email, `Copied email: ${profile.email}`)}
              >
                Copy email
              </button>

              <div className="hero-links-inline">
                <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href={profile.links.orcid} target="_blank" rel="noopener noreferrer">
                  ORCID
                </a>
                <a href={profile.phoneHref}>{profile.phone}</a>
              </div>
            </div>

            <dl className="evidence-strip">
              {profile.evidenceStrip.map((item) => (
                <div key={item.label} className="evidence-item">
                  <dt>{item.label}</dt>
                  <dd>
                    {item.value}
                    <span className="evidence-sub">{item.sub}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="hero-aside" aria-label="Portrait and matched CV">
            <div className="portrait-card">
              <div className="portrait-frame">
                <img
                  src={profile.avatar}
                  alt={`Portrait of ${profile.name} wearing a white collared shirt`}
                  width="769"
                  height="1024"
                  fetchPriority="high"
                />
              </div>
              <div className="portrait-caption">
                <span>{profile.location}</span>
                <span>{profile.handle}</span>
              </div>
            </div>

            <div className="recommended-cv-card">
              <strong>{profile.cvPack.title}</strong>
              <span>{profile.cvPack.desc}</span>
              <a className="aside-link" href={profile.cvUrl} target="_blank" rel="noopener noreferrer">
                {profile.cvPack.ctaLabel}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
