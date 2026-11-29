import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SocialLinks from '@/components/data/SocialLinks';

const professionalLinks = SocialLinks.filter(({ label }) => ['LinkedIn', 'GitHub', 'Email'].includes(label));

const Footer = ({ backToTop = '#home' }) => (
  <footer className="border-t border-border">
    <div className="container flex flex-wrap items-start justify-between gap-x-10 gap-y-6 py-8">
      <Link to="/#home" className="flex items-center gap-3">
        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary font-display font-extrabold text-[hsl(var(--on-accent))]">jm.</span>
        <span>
          <span className="block font-display font-semibold text-secondary-foreground">Joel Mayol Jr.</span>
          <span className="text-xs">Thoughtful websites. Lasting impact.</span>
        </span>
      </Link>
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <Link to="/projects" className="hover:text-primary">All projects</Link>
        <Link to="/resume" className="hover:text-primary">Résumé</Link>
        {professionalLinks.map(({ label, url }) => (
          <a key={label} href={url} className="inline-flex items-center gap-1 hover:text-primary">
            {label} <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </div>
    <div className="container flex flex-wrap items-center justify-between gap-4 border-t border-border py-4 text-sm">
      <p>© {new Date().getFullYear()} Joel Mayol Jr.</p>
      <a href={backToTop} className="inline-flex items-center gap-1.5 hover:text-primary">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
    </div>
  </footer>
);

export default Footer;
