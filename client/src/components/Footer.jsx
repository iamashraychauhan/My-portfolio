import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import Socials from './Socials';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-cta card card-purple">
          <div>
            <h2>Got an idea? Let's build it together.</h2>
            <p>{profile.availability}.</p>
          </div>
          <Link to="/contact" className="btn btn-yellow big">Say hello →</Link>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}. Made with React, Node.js & lots of ☕</span>
          <Socials />
        </div>
      </div>
    </footer>
  );
}
