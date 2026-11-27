import { ChevronDown } from 'lucide-react';
import WorkExperience from '@/components/data/WorkExperience';

const Experience = () => (
  <section id="experience">
    <div className="container section-space grid items-start gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
      <h2 className="section-title">Always building.<br />Always <span className="text-primary">growing.</span></h2>
      <div className="border-t border-border">
        {WorkExperience.map(({ company, year, respon }, index) => (
          <details key={company} open={index === 0} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
              <span className="flex flex-col gap-1">
                <span className="font-display text-xl font-semibold text-secondary-foreground">{company}</span>
                <span className="text-sm">{year}</span>
              </span>
              {index === 0 && <span className="ml-auto rounded-md border border-primary/30 px-2 py-1 text-xs text-primary">Current</span>}
              <ChevronDown size={19} aria-hidden="true" className="shrink-0 text-primary transition-transform group-open:rotate-180" />
            </summary>
            <div className="space-y-6 pb-6 pl-4">
              {respon.map(({ position, year, list }) => (
                <div key={position} className="border-l border-border pl-4">
                  <h3 className="font-semibold">{position}</h3>
                  <p className="mt-1 text-sm">{year}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-4 text-sm leading-relaxed marker:text-primary">
                    {list.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
