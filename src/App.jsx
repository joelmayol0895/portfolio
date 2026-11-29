import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import LoadingScreen from './components/LoadingScreen';
import Home from './components/pages/Home';
import AllProjects from './components/pages/AllProjects';
import Resume from './components/pages/Resume';
import NotFound from './components/pages/NotFound';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const startedAt = performance.now();
    let revealTimer;
    const reveal = () => setIsLoading(false);
    const onLoad = () => {
      const remaining = Math.max(0, 1000 - (performance.now() - startedAt));
      revealTimer = window.setTimeout(reveal, remaining);
    };

    // Keep slow third-party assets from holding the portfolio behind the loader.
    const fallbackTimer = window.setTimeout(reveal, 1500);
    if (document.readyState === 'complete') {
      onLoad();
    } else {
      window.addEventListener('load', onLoad, { once: true });
    }

    return () => {
      window.removeEventListener('load', onLoad);
      window.clearTimeout(revealTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <>
      <Analytics />
      {isLoading && <LoadingScreen />}
      <div inert={isLoading} aria-busy={isLoading}>
        <BrowserRouter>
          <Routes>
            <Route index element={<Home />} />
            <Route path="projects" element={<AllProjects />} />
            <Route path="resume" element={<Resume />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
};

export default App;
