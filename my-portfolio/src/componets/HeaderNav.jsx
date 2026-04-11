import { Link } from 'react-router-dom';

export function HeaderNav() {
  return (
    <header>
      <nav>
        <ul style={{ display: 'flex', justifyContent: 'center', gap: '10rem',
          listStyle: 'none', marginTop: '5rem', backgroundColor: 'white', paddingBlock: '1rem' }}>
          <li><Link to="/aboutme">About Me</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/resume">Resume</Link></li>
        </ul>
      </nav>
    </header>
  );
}