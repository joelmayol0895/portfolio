import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

const links = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
];

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Main navigation" className="container relative flex min-h-20 items-center justify-between gap-4" onKeyDown={event => {
      if (event.key === 'Escape') setIsOpen(false);
    }}>
      <a href="#home" className="flex items-center gap-2.5 font-display font-bold text-secondary-foreground" onClick={() => setIsOpen(false)}>
        <span className="grid size-9 place-items-center rounded-xl bg-primary text-base text-[hsl(var(--on-accent))]">jm.</span>
        Joel Mayol Jr.
      </a>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="main-navigation-links"
        aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
        onClick={() => setIsOpen(open => !open)}
        className="order-last grid size-10 cursor-pointer place-items-center rounded-full border border-border md:hidden"
      >
        {isOpen ? <X size={18} /> : <Menu size={18} />}
      </button>
      <div id="main-navigation-links" className={`${isOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-5 border-b border-border bg-background p-5 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}>
        {links.map(({ label, href }) => (
          <a key={href} href={href} className="text-sm font-semibold hover:text-primary" onClick={() => setIsOpen(false)}>{label}</a>
        ))}
        <a href="#contact" className="inline-flex items-center gap-1 text-sm font-semibold text-primary md:hidden" onClick={() => setIsOpen(false)}>Let’s talk <ArrowUpRight size={15} /></a>
      </div>
      <div className="ml-auto flex items-center gap-3 md:ml-0">
        <ThemeToggle />
        <a href="#contact" className="button hidden min-h-10 md:inline-flex">Let’s talk <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </nav>
  );
};

export default NavBar;
