import './App.css';
import { Aboutme } from './componets/Aboutme'; // Checked spelling
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Projects } from './componets/Projects';
import { Resume } from './componets/Resume';
import { HeaderNav } from './componets/HeaderNav';

function App() {
  return (
    <BrowserRouter>
      <HeaderNav/>
      <Routes>
        {/* Setting path to "/" makes this the default page */}
        <Route path='/' element={<Aboutme />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/resume' element={<Resume />} />
        {/* Optional: Catch-all route for 404 errors */}
        <Route path='*' element={<div>Page Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;