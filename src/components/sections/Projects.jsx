import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectGrid from '@/components/ProjectGrid';
import { featuredProjects } from '@/components/data/ProjData';

const Projects = () => (
  <section id="projects">
    <div className="container section-space">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="section-title">A few things I’ve <span className="text-primary">built.</span></h2>
        <p className="max-w-[35ch] text-sm leading-relaxed">Thoughtful websites. Purposeful experiences. Here’s a look at some recent work.</p>
      </div>
      <ProjectGrid projects={featuredProjects} browserPreview />
      <div className="mt-8 flex justify-center">
        <Link to="/projects" className="button button-primary">View all projects <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
    </div>
  </section>
);

export default Projects;
