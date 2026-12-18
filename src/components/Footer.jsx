import Icon from './Icons.jsx';
import { profile } from '../data/profile.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="footer-built">Built with React and Three.js</p>
        <ul className="footer-links" aria-label="Social links">
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
              <Icon name="github" size={18} />
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
              <Icon name="linkedin" size={18} />
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" size={18} />
            </a>
          </li>
        </ul>
        <a className="to-top" href="#top">
          Back to top
          <Icon name="arrow" size={16} style={{ transform: 'rotate(-90deg)' }} />
        </a>
      </div>
    </footer>
  );
}
