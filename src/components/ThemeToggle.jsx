import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

const ThemeToggle = () => {
  const [isLight, setIsLight] = useState(() => typeof window !== 'undefined' && localStorage.getItem('theme') === 'light');

  useEffect(() => {
    document.documentElement.classList.toggle('light', isLight);
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  }, [isLight]);

  const Icon = isLight ? Moon : Sun;

  return (
    <button
      type="button"
      onClick={() => setIsLight(light => !light)}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-border text-foreground hover:border-primary hover:text-primary"
    >
      <Icon size={17} aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
