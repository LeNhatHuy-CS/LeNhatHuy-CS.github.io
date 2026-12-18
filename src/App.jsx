import { useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Publications from './components/Publications.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import InspectDialog from './components/InspectDialog.jsx';
import { inspectData } from './data.js';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light');
  const [category, setCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSkill, setActiveSkill] = useState('');
  const [inspectKey, setInspectKey] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  const openerRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => () => clearTimeout(toastTimerRef.current), []);

  function showToast(msg) {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2200);
  }

  function handleCopy(text, toastLabel) {
    if (!navigator.clipboard) {
      showToast(toastLabel);
      return;
    }
    navigator.clipboard.writeText(text).then(() => showToast(toastLabel));
  }

  function handleInspect(key, triggerEl) {
    openerRef.current = triggerEl || null;
    setInspectKey(key);
  }

  function handleToggleSkill(token) {
    setActiveSkill((prev) => {
      const next = prev === token ? '' : token;
      if (next) {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }
      return next;
    });
  }

  function handleClearFilters() {
    setCategory('all');
    setSearchQuery('');
    setActiveSkill('');
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main id="main-content">
        <Hero onCopy={handleCopy} />
        <Publications onInspect={handleInspect} onCopy={handleCopy} />
        <Projects
          category={category}
          onSelectCategory={setCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeSkill={activeSkill}
          onClearFilters={handleClearFilters}
          onInspect={handleInspect}
        />
        <Experience />
        <Skills activeSkill={activeSkill} onToggleSkill={handleToggleSkill} />
        <Contact onCopy={handleCopy} />
      </main>

      <Footer />

      <InspectDialog
        item={inspectKey ? inspectData[inspectKey] : null}
        openerRef={openerRef}
        onClose={() => setInspectKey(null)}
      />

      <div className={`toast${toastMsg ? ' is-visible' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
