import { ArrowDownToLine, MapPin } from 'lucide-react';
import Resume from '@/assets/images/Resume.pdf';

const About = () => (
  <section id="about" className="border-y border-border bg-background-secondary">
    <div className="container section-space grid items-start gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <div>
        <h2 className="section-title">A developer’s mind.<br />A designer’s <span className="text-primary">eye.</span></h2>
        <p className="mt-5 flex items-center gap-2 text-sm"><MapPin size={15} className="text-primary" aria-hidden="true" /> Based in Cebu. Building for everywhere.</p>
      </div>
      <div className="space-y-5 leading-relaxed">
        <p className="text-lg text-secondary-foreground">I care about the details that make a website feel right — the layout, the interactions, the speed, and everything in between.</p>
        <p>I build custom WordPress themes, child templates, and reusable components. Working with Divi and Elementor, I translate Figma designs into responsive websites that are easy to use and easy to maintain.</p>
        <p>Beyond the interface, I dig into technical SEO: crawl and indexing diagnostics, Core Web Vitals, and structured data. Because a great website should work as well as it looks.</p>
        <a href={Resume} download="Joel-Mayol-Resume.pdf" className="button mt-1 border-primary text-primary hover:bg-primary/10">Download Resume <ArrowDownToLine size={17} aria-hidden="true" /></a>
      </div>
    </div>
  </section>
);

export default About;
