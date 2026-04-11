import { NavLink } from 'react-router-dom';
import '../App.css';

export function HeaderNav() {
  return (
    <header className="site-header">
      <nav className="site-nav">
        <ul className="nav-list">
          <li><NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}>About Me</NavLink></li>
          <li><NavLink to="/projects" className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}>Projects</NavLink></li>
          <li><NavLink to="/resume" className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}>Resume</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}