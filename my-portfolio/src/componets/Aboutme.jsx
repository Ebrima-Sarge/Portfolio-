import Profile from './Icons/profile.jpeg';
import Linkdle from './Icons/Linkdle.svg';
import Github from './Icons/Github.svg';
import '../App.css';


export function Aboutme() {
  return (
    <>
      <main>
        <div style={{
          maxWidth: '100%', display: 'flex', justifyContent: 'center',
          alignItems: 'center', position: 'relative', padding: '7rem', gap: '5rem'
        }}>
          <div className='introBlock'>
            Hi, I'm Ebrima Sarge a Frontend Developer<br />
            with a great skills of CSS, and JavaScript, Typescript and React. I focus on building modern, responsive and user-friendly web applications also priotizing SEO and accessibility. I love exploring new technologies and learning new things by taking on new challenges.
          </div>


          <img style={{ height: '15rem', width: '15rem' }} src={Profile} alt="Profile photo" />
        </div>
      </main>

      <section>
        <div style={{ display: 'flex', justifyContent: 'center', color: 'white' }}>
          <h2>GET IN TOUCH</h2>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <nav>
            <a href="https://www.linkedin.com/in/ebrima-sarge-4b65ba215?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app">
              <img className="Linkdle" src={Linkdle} alt="LinkedIn" />
            </a>
            <a href="https://github.com/Ebrima-Sarge">
              <img className="Github" src={Github} alt="GitHub" />
            </a>
          </nav>
        </div>
      </section>
    </>
  );
}
