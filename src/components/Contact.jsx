import { profile } from '../data.js';

export default function Contact({ onCopy }) {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-panel">
          <div>
            <h2>Contact &amp; Internship Availability</h2>
            <p>
              Available immediately for full-time AI/ML or Backend Software Engineering internships in Ho Chi Minh City.
            </p>
          </div>
          <div className="contact-actions">
            <a className="btn-primary" href={`mailto:${profile.email}`}>
              Email: {profile.email}
            </a>
            <button
              className="btn-secondary"
              type="button"
              onClick={() => onCopy(profile.email, `Copied email: ${profile.email}`)}
            >
              Copy Email
            </button>
            <a className="btn-secondary" href={profile.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a className="btn-secondary" href={profile.links.orcid} target="_blank" rel="noopener noreferrer">
              ORCID
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
