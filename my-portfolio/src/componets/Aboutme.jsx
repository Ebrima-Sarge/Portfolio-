import Profile from './Icons/profile.png';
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
            With great skills of HTML, CSS, and JavaScript currently studying at Hyper Island.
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
            <img className="Linkdle" src={Linkdle} alt="LinkedIn" />
            <img className="Github" src={Github} alt="GitHub" />
          </nav>
        </div>
      </section>
    </>
  );
}
