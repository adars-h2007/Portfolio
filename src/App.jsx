import { useCallback, useState } from 'react';
import Background from './components/Background.jsx';
import Loader from './components/Loader.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import TechStack from './components/TechStack.jsx';
import Services from './components/Services.jsx';
import Projects from './components/Projects.jsx';
import { Journey, Achievements } from './components/Journey.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { useGlobalScroll } from './hooks/hooks.js';

export default function App() {
  const [ready, setReady] = useState(false);
  const [category, setCategory] = useState('all');
  const [tech, setTech] = useState(null);
  const [openId, setOpenId] = useState(null);
  useGlobalScroll();

  const onDone = useCallback(() => setReady(true), []);

  const showProjectsUsing = (name) => {
    setCategory('all');
    setTech(name);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`app${ready ? ' is-ready' : ''}`}>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <Background />
      <Loader onDone={onDone} />
      <div className="scroll-progress" aria-hidden="true" />
      <Nav />
      <main>
        <Hero onOpenProject={(id) => { setCategory('all'); setTech(null); setOpenId(id); }} />
        <About />
        <TechStack onShowProjects={showProjectsUsing} />
        <Services />
        <Projects category={category} setCategory={setCategory} tech={tech} setTech={setTech} openId={openId} setOpenId={setOpenId} />
        <Journey />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
