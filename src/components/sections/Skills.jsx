import { Code2, Figma, Gauge, Layers3, Search, Workflow } from 'lucide-react';
import SkillsData from '../data/SkillsData';

const icons = {
  wordpress: Layers3,
  frontend: Code2,
  'technical-seo': Gauge,
  'seo-tools': Search,
  design: Figma,
  deployment: Workflow,
};

const Skills = () => (
  <section id="skills" className="border-y border-border bg-background-secondary">
    <div className="container section-space">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="section-title">The right tools.<br />The right <span className="text-primary">approach.</span></h2>
        <p className="max-w-[35ch] text-sm leading-relaxed">A versatile toolkit to take your project from the first idea to the final launch.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SkillsData.map(({ id, label, caption, skills }) => {
          const Icon = icons[id];

          return (
            <section key={id} className="rounded-2xl border border-border bg-background/65 p-5 transition-colors hover:border-primary/55 sm:p-6">
              <div className="mb-4 flex flex-col items-start gap-4">
                <div className="grid size-10 shrink-0 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                  <Icon size={19} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold leading-tight">{label}</h3>
              </div>
              <p className="mb-4 text-sm">{caption}</p>
              <ul className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <li key={skill} className="rounded-lg border border-border bg-background-secondary/55 px-2.5 py-1.5 text-sm leading-snug">
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  </section>
);

export default Skills;
