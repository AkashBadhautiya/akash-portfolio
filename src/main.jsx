import React from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {profile} from './content/profile';
import {Hero, About, Experience, Education, Projects, Research, Skills, Contact} from './components/Sections';
import './styles.css';

// Reorder, hide, or add sections here. The navigation updates automatically.
const sections = [
  { id: 'about', label: 'About', Component: About },
  { id: 'experience', label: 'Experience', Component: Experience },
  { id: 'education', label: 'Education', Component: Education },
  { id: 'projects', label: 'Projects', Component: Projects },
  { id: 'research', label: 'Research', Component: Research },
  { id: 'skills', label: 'Skills', Component: Skills },
  { id: 'contact', label: 'Contact', Component: Contact },
];

function App(){
  const [menu,setMenu]=React.useState(false);
  return <div className="app"><header className="nav wrap"><a className="brand" href="#home">AB<span>.</span></a><button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation" aria-expanded={menu}>{menu?<X size={24}/>:<Menu size={24}/>}</button><nav className={menu?'nav-links open':'nav-links'} aria-label="Main navigation">{sections.map(({id,label})=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}<a className="nav-resume" href={profile.resume} target="_blank" rel="noopener noreferrer">Resume <ArrowUpRight size={14}/></a></nav></header><main><Hero/>{sections.map(({id,Component})=><Component key={id}/>)}</main><footer className="footer wrap"><a className="brand" href="#home">AB<span>.</span></a><span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span></footer></div>;
}
createRoot(document.getElementById('root')).render(<App/>);
