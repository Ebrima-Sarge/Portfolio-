import Profile from './Icons/profile.png';
import  Linkdle  from './Icons/Linkdle.svg';
import Github  from './Icons/Github.svg';
import { HeaderNav, } from './HeaderNav';
 export function Aboutme () {

    return (

        <>
    
        <HeaderNav/>
        <main>
        <div style={{maxWidth: '100%', display: "flex", justifyContent: "center", alignItems: 'center', position: 'relative', padding: '7rem', gap: "5rem"}}>
    <div style={{ marginTop: '5rem', color: 'white', fontSize: 20, fontFamily: 'Inter', fontWeight: '400', wordWrap: 'break-word'}}>Hi, I’m  Ebrima Sarge a Frontend Developer<br/>With great skills of HTML, CSS, and JavaScript currently studying at Hyper Island.</div>
<img style= {{height: '15rem', width: '15rem'}}    src={Profile} alt="React Logo" />

</div>
        </main>

        <section>
         
               <div style={{display: 'flex', justifyContent: 'center', color: 'white'}}><h2 >GET IN TOUCH</h2></div> 
                
                <div style={{display: 'flex', justifyContent: 'center'}}>
                <nav>
                    <img src={Linkdle} />
                    <img src= {Github} />
                    

                </nav>
                </div>
        
        </section>




        </>

    );

};
