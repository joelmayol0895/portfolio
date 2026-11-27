import { ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ project, browserPreview }) => (
  <li className="min-w-0">
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-[transform,border-color] hover:border-primary/60 motion-safe:hover:-translate-y-1 focus-visible:border-primary"
    >
      {project.img && (
        <div className={browserPreview ? 'bg-background-secondary p-4 pb-0 sm:p-5 sm:pb-0' : ''}>
          {browserPreview && (
            <div aria-hidden="true" className="flex min-w-0 items-center gap-1 rounded-t-md bg-slate-100 px-2 py-1.5 text-[10px] text-slate-600">
              <span className="size-1.5 shrink-0 rounded-full bg-slate-400" />
              <span className="size-1.5 shrink-0 rounded-full bg-slate-400" />
              <span className="size-1.5 shrink-0 rounded-full bg-slate-400" />
              <span className="mx-auto truncate rounded bg-slate-200 px-2">{new URL(project.url).hostname}</span>
            </div>
          )}
          <div className="aspect-[16/10] overflow-hidden">
            <img
              src={project.img}
              alt=""
              loading="lazy"
              className={`h-full w-full object-cover object-top ${project.featured ? 'origin-top scale-115' : ''}`}
            />
          </div>
        </div>
      )}
      <div className="flex flex-1 items-start justify-between gap-4 p-5">
        <div className="min-w-0">
          {project.role && <p className="mb-2 text-xs font-semibold tracking-wide text-foreground uppercase">{project.role}</p>}
          <h3 className="text-xl font-semibold leading-snug tracking-tight group-hover:text-primary">{project.name}</h3>
          <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-1.5 text-xs">
            {project.stack.split(' · ').map(technology => (
              <li key={technology} className="rounded border border-border px-2 py-1">{technology}</li>
            ))}
          </ul>
        </div>
        <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
      </div>
    </a>
  </li>
);

const ProjectGrid = ({ projects, browserPreview = false }) => (
  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {projects.map(project => <ProjectCard key={project.url} project={project} browserPreview={browserPreview} />)}
  </ul>
);

export default ProjectGrid;
