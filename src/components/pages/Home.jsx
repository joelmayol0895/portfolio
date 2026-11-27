import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import NavBar from '../sections/NavBar';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Experience from '../sections/Experience';
import Projects from '../sections/Projects';
import Contact from '../sections/Contact';
import Footer from '../sections/Footer';

const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <a href="#main-content" className="button button-primary sr-only z-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-3">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <NavBar />
      </header>
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Home;
