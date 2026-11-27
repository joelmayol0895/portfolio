import { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectGrid from '@/components/ProjectGrid';
import ThemeToggle from '@/components/ThemeToggle';
import Footer from '@/components/sections/Footer';
import { builtProjects, maintainedProjects, customThemeProjects } from '@/components/data/ProjData';

const projectGroups = [
  { id: 'divi-builds', title: 'Divi Development', projects: builtProjects },
  { id: 'maintenance', title: 'Website Maintenance', projects: maintainedProjects },
  { id: 'custom-themes', title: 'Custom Theme Development', projects: customThemeProjects },
];

const AllProjects = () => {
  const heading = useRef(null);

  useEffect(() => {
    heading.current.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header id="projects-top" className="border-b border-border">
        <div className="container mx-auto flex items-center justify-between gap-4 py-4">
          <Link to="/#projects" className="button">
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to portfolio
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="container section-space space-y-12">
        <div>
          <h1 ref={heading} tabIndex={-1} className="section-title mb-7">
            All <span className="text-primary">Projects</span>
          </h1>
          <nav aria-label="Project categories" className="flex flex-wrap gap-3">
            {projectGroups.map(({ id, title }) => (
              <a key={id} href={`#${id}`} className="button">
                {title}
              </a>
            ))}
          </nav>
        </div>

        {projectGroups.map(({ id, title, projects }) => (
          <section key={id} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-6">
            <h2 id={`${id}-heading`} className="mb-4 text-2xl font-bold">{title}</h2>
            <ProjectGrid projects={projects} />
          </section>
        ))}
      </main>

      <Footer backToTop="#projects-top" />
    </div>
  );
};

export default AllProjects;
