import { ArrowDown, ArrowUpRight, Code2, Gauge, Layers3, MapPin } from 'lucide-react';
import { getYearsOfExperience } from '@/components/data/WorkExperience';
import Portrait from '@/assets/images/profile.webp';

const Hero = () => (
  <section id="home">
    <div className="container">
      <div className="grid items-center gap-12 py-14 md:grid-cols-[1.15fr_1fr] md:gap-10 md:py-20 lg:gap-20 lg:py-24">
        <div>
          <p className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" /> Available for new opportunities
          </p>
          <h1 className="text-[clamp(3.7rem,7vw,6rem)] font-semibold leading-[1.02] tracking-[-0.075em]">
            Good design.<br />
            Clean code.<br />
            <span className="text-primary">Real impact.</span>
          </h1>
          <p className="mt-6 max-w-[43ch] text-base leading-relaxed">
            Hi, I’m <strong className="font-semibold text-secondary-foreground">Joel Mayol Jr.</strong> — a WordPress developer turning thoughtful designs into powerful web experiences.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#projects" className="button button-primary">Explore my work <ArrowDown size={17} aria-hidden="true" /></a>
            <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary-foreground hover:text-primary">
              Let’s work together <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold">
            <span>WordPress development</span><span className="text-primary" aria-hidden="true">·</span>
            <span>Frontend</span><span className="text-primary" aria-hidden="true">·</span>
            <span>Technical SEO</span>
          </p>
        </div>

        <figure className="portrait-frame">
          <div className="portrait-card">
            <div aria-hidden="true" className="flex items-center justify-between px-5 py-3 text-primary">
              <span className="flex gap-1.5">
                <span className="size-1.5 rounded-full bg-current" />
                <span className="size-1.5 rounded-full bg-current opacity-60" />
                <span className="size-1.5 rounded-full bg-current opacity-30" />
              </span>
              <Code2 size={18} />
            </div>
            <img src={Portrait} alt="Joel Mayol Jr." fetchPriority="high" className="aspect-[1.16] w-full object-cover object-[center_35%]" />
            <figcaption className="flex items-center justify-between gap-4 px-5 py-4">
              <span>
                <strong className="font-display text-secondary-foreground">Joel Mayol Jr.</strong>
                <span className="mt-1 flex items-center gap-1.5 text-xs">
                  <MapPin size={13} aria-hidden="true" /> Cebu City, Philippines
                </span>
              </span>
              <span aria-hidden="true" className="font-display text-3xl font-extrabold tracking-tighter text-primary">jm.</span>
            </figcaption>
          </div>
        </figure>
      </div>
      <ul className="grid gap-y-5 border-y border-border py-6 sm:grid-cols-3 sm:divide-x sm:divide-border">
        <li className="flex items-center gap-3 sm:pr-4">
          <strong className="font-display text-3xl leading-none text-primary">{getYearsOfExperience()}+</strong>
          <span className="text-sm">Years in web development</span>
        </li>
        <li className="flex items-center gap-3 sm:px-4">
          <Layers3 size={23} aria-hidden="true" className="shrink-0 text-primary" />
          <span className="text-sm">Custom-built WordPress experiences</span>
        </li>
        <li className="flex items-center gap-3 sm:pl-4">
          <Gauge size={23} aria-hidden="true" className="shrink-0 text-primary" />
          <span className="text-sm">Performance-minded. Detail-driven.</span>
        </li>
      </ul>
    </div>
  </section>
);

export default Hero;
