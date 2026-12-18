import { profile } from '../data.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          &copy; {new Date().getFullYear()} {profile.name} · Ho Chi Minh City, Vietnam
        </span>
        <span>
          {profile.email} · {profile.phone}
        </span>
      </div>
    </footer>
  );
}
