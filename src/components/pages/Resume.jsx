import { useEffect } from 'react';
import { ArrowDown, ArrowLeft, ArrowUpRight as Icon, Code, Mail, MapPin, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import portrait from '@/assets/images/resume-portrait.webp';
import resumeFile from '@/assets/images/Resume.pdf';
import NavBar from '@/components/sections/NavBar';
import Footer from '@/components/sections/Footer';
import { getYearsOfExperience } from '@/components/data/WorkExperience';
import "./resume.css";

const capabilities = [
  {
    name: "WordPress",
    items: "Custom themes and plugins, child themes, Divi, Elementor, ongoing maintenance",
  },
  {
    name: "Development",
    items: "HTML5, CSS3, JavaScript, TypeScript, jQuery, PHP, MySQL, Bootstrap, Tailwind CSS",
  },
  {
    name: "SEO & performance",
    items: "Technical SEO audits, crawling, indexing checks, Core Web Vitals, structured data",
  },
  {
    name: "Design & workflow",
    items: "Figma, Photoshop, Illustrator, Git, GitHub, Cloudflare, FileZilla",
  },
  {
    name: "SEO platforms",
    items: "Ahrefs, SEMrush, Screaming Frog, Search Console, PageSpeed Insights, Rich Results Test",
  },
];

const employers = [
  {
    company: "OGIS Philippines",
    period: "Sep 2025 — Present",
    roles: [
      {
        title: "WordPress Developer",
        dates: "Apr 2026 — Present",
        type: "Full-time",
        bullets: [
          "Develop and maintain WordPress websites, landing pages, and reusable components across multiple web properties.",
          "Build Divi-compatible child-theme templates and translate Figma designs into responsive desktop and mobile experiences.",
          "Troubleshoot theme, plugin, PHP, CSS, and JavaScript issues; support technical SEO and site-performance improvements.",
        ],
      },
      {
        title: "WordPress Developer",
        dates: "Sep 2025 — Apr 2026",
        type: "Part-time",
        bullets: [
          "Built landing pages and site sections using Divi, child-theme templates, and frontend technologies.",
          "Supported WordPress maintenance, security and performance improvements, and Git-based collaboration.",
        ],
      },
    ],
  },
  {
    company: "Humedit",
    period: "Apr 2025 — Feb 2026",
    roles: [
      {
        title: "WordPress Developer",
        dates: "Apr 2025 — Feb 2026",
        bullets: [
          "Develop and customize WordPress themes, plugins, and responsive websites using PHP, HTML, CSS, and JavaScript.",
          "Manage website maintenance, content updates, security, backups, and performance optimization.",
          "Troubleshoot front-end and back-end issues while ensuring cross-browser compatibility and code quality.",
          "Collaborate with designers and developers to deliver functional, user-friendly websites.",
          "Support SEO/SEM implementation and manage version control using Git and GitHub.",
        ],
      },
    ],
  },
  {
    company: "ALFA – Taskeveryday",
    period: "Feb 2019 — Feb 2025",
    roles: [
      {
        title: "Team Lead",
        dates: "Sep 2023 — Feb 2025",
        bullets: [
          "Led and mentored front-end developers, ensuring timely project delivery and adherence to coding standards.",
          "Managed project timelines, requirements, and quality while coordinating with stakeholders.",
          "Developed KPI tracking systems and conducted performance evaluations to improve team productivity.",
          "Identified project risks, implemented corrective actions, and encouraged cross-team collaboration.",
        ],
      },
      {
        title: "Quality Assurance",
        dates: "Oct 2021 — Sep 2023",
        bullets: [
          "Reviewed and tested email and review widgets to ensure functionality, accuracy, and quality.",
          "Verified design consistency against mockups and ensured correct implementation of client assets.",
          "Validated project requirements, developer output, and compliance with quality standards.",
        ],
      },
      {
        title: "Frontend Developer",
        dates: "Feb 2019 — Oct 2021",
        bullets: [
          "Developed and validated front-end components for email and review widgets.",
          "Ensured accurate implementation of design mockups, client assets, and project requirements.",
          "Maintained frontend quality standards through code reviews, testing, and issue resolution.",
        ],
      },
    ],
  },
  {
    company: "Proweaver, Inc.",
    period: "Jun 2016 — Dec 2019",
    roles: [
      {
        title: "Frontend Web Developer",
        dates: "Jun 2016 — Dec 2019",
        bullets: [
          "Developed responsive WordPress websites and front-end interfaces using HTML5, CSS3, and JavaScript.",
          "Converted design mockups into functional, mobile-friendly layouts with cross-browser compatibility.",
          "Performed HTML/CSS validation, troubleshooting, and website quality checks.",
          "Collaborated with designers and stakeholders to deliver projects on schedule.",
          "Used Git and FileZilla for version control and website deployment.",
        ],
      },
    ],
  },
];

const sections = [
  ["profile", "Profile"],
  ["capabilities", "Core capabilities"],
  ["career", "Professional experience"],
  ["technical-seo", "Technical SEO"],
  ["education", "Education"],
  ["portfolio", "Selected work"],
];

function SectionLabel({ number, title, id }) {
  return (
    <div className="resume-section-label">
      <span>{number}</span>
      <h3 id={id}>{title}</h3>
    </div>
  );
}

export default function Resume() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Résumé | Joel Mayol Jr.';
    window.scrollTo({ top: 0, behavior: 'instant' });
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <div className="resume-view">
      <header className="relative z-20 border-b border-border">
        <NavBar />
      </header>
      <main className="resume-page container" id="resume-top">
        <section className="resume-intro" aria-labelledby="resume-heading">
          <Link to="/" className="text-link resume-back">
            <ArrowLeft aria-hidden="true" size={14} /> Back to portfolio
          </Link>
          <div className="resume-intro-row">
            <div>
              <div className="eyebrow">
                <span className="tiny-dot" /> THE FULL PICTURE
              </div>
              <h1 id="resume-heading">
                Experience, <span>in detail.</span>
              </h1>
              <p>A decade of building for the web. Here’s the story so far.</p>
            </div>
            <div className="resume-actions">
              <button className="resume-print" type="button" onClick={() => window.print()}>
                <Printer aria-hidden="true" size={17} />
                Print
              </button>
              <a href={resumeFile} download="Joel-Mayol-Jr-Resume.pdf" className="button button-primary">
                Download resume <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </section>

        <div className="resume-layout">
          <aside className="resume-sidebar" aria-label="Resume navigation and contact">
            <div className="resume-sidebar-inner">
              <div className="resume-sidebar-label">ON THIS PAGE</div>
              <nav aria-label="Resume sections">
                {sections.map(([id, label], index) => (
                  <a key={id} href={`#${id}`}>
                    <span>0{index + 1}</span>
                    {label}
                    <Icon aria-hidden="true" size={12} />
                  </a>
                ))}
              </nav>
              <div className="resume-sidebar-contact">
                <span className="resume-sidebar-label">LET’S CONNECT</span>
                <a href="mailto:joelmayol0895@gmail.com">
                  <Mail aria-hidden="true" size={14} />
                  <span>joelmayol0895@gmail.com</span>
                </a>
                <a href="tel:+639435263720">
                  <span className="resume-phone-icon" aria-hidden="true">
                    +
                  </span>
                  +63 943 526 3720
                </a>
                <p>
                  <MapPin aria-hidden="true" size={14} />
                  Cebu City, Philippines
                </p>
              </div>
              <a className="resume-pdf-card" href={resumeFile} download="Joel-Mayol-Jr-Resume.pdf">
                <span className="resume-file-icon">PDF</span>
                <span>
                  <strong>Take a copy with you.</strong>
                  <small>Original resume · 2 pages · 77 KB</small>
                </span>
                <ArrowDown aria-hidden="true" size={15} />
              </a>
              <Link to="/#contact" className="text-link resume-sidebar-cta">
                Have a role in mind? Let’s talk <Icon aria-hidden="true" size={13} />
              </Link>
            </div>
          </aside>

          <article className="resume-document" aria-label="Joel Mayol Jr. resume">
            <header className="resume-identity">
              <div className="resume-identity-top">
                <div>
                  <div className="eyebrow">CURRICULUM VITAE</div>
                  <h2>
                    Joel Mayol Jr<span>.</span>
                  </h2>
                  <p>
                    WordPress Developer <i /> Frontend Developer <i /> Technical SEO
                  </p>
                </div>
                <img src={portrait} alt="Joel Mayol Jr." width="84" height="84" />
              </div>
              <div className="resume-identity-contact">
                <span>
                  <MapPin aria-hidden="true" size={12} /> Cebu City, Philippines
                </span>
                <a href="mailto:joelmayol0895@gmail.com">joelmayol0895@gmail.com</a>
                <a href="tel:+639435263720">+63 943 526 3720</a>
              </div>
            </header>

            <section id="profile" className="resume-block" aria-labelledby="profile-heading">
              <SectionLabel id="profile-heading" number="01" title="Profile" />
              <p className="resume-profile">
                WordPress and frontend developer with <strong>{getYearsOfExperience()}+ years of experience</strong>{" "}
                building responsive websites, developing custom templates, and supporting multi-site
                maintenance. Experienced with Divi, Elementor, Figma-to-WordPress implementation, and
                PHP, HTML, CSS, and JavaScript troubleshooting. Brings practical technical SEO
                expertise spanning crawl diagnostics, indexing, page performance, and structured-data
                validation.
              </p>
            </section>

            <section id="capabilities" className="resume-block" aria-labelledby="capabilities-heading">
              <SectionLabel id="capabilities-heading" number="02" title="Core capabilities" />
              <dl className="resume-capabilities">
                {capabilities.map((item) => (
                  <div key={item.name}>
                    <dt>{item.name}</dt>
                    <dd>{item.items}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section id="career" className="resume-block" aria-labelledby="career-heading">
              <SectionLabel id="career-heading" number="03" title="Professional experience" />
              <div className="resume-career">
                {employers.map((employer, index) => (
                  <div className="resume-employer" key={employer.company}>
                    <div className="resume-employer-heading">
                      <h3>
                        {employer.company}
                        {index === 0 && <span className="resume-current">Current</span>}
                      </h3>
                      <span>{employer.period}</span>
                    </div>
                    <div className="resume-roles">
                      {employer.roles.map((role) => (
                        <section
                          className="resume-role"
                          key={`${role.title}-${role.dates}`}
                          aria-label={`${role.title} at ${employer.company}`}
                        >
                          <div className="resume-role-heading">
                            <h4>
                              {role.title}
                              {"type" in role && <span>{role.type}</span>}
                            </h4>
                            <span>{role.dates}</span>
                          </div>
                          <ul>
                            {role.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="technical-seo" className="resume-block" aria-labelledby="technical-seo-heading">
              <SectionLabel id="technical-seo-heading" number="04" title="Technical SEO experience" />
              <p>
                Hands-on support for on-page and technical website audits: keyword and competitor
                research with Ahrefs and SEMrush; crawl and indexing reviews using Screaming Frog and
                Google Search Console; performance and Core Web Vitals checks with PageSpeed Insights;
                and structured-data testing with Google Rich Results Test.
              </p>
            </section>

            <section id="education" className="resume-block" aria-labelledby="education-heading">
              <SectionLabel id="education-heading" number="05" title="Education" />
              <div className="resume-education">
                <span className="skill-icon">
                  <Code aria-hidden="true" size={22} />
                </span>
                <div>
                  <h3>Bachelor of Science in Information Technology</h3>
                  <p>University of Cebu Lapu-Lapu & Mandaue</p>
                </div>
                <span>2012 — 2016</span>
              </div>
            </section>

            <section id="portfolio" className="resume-block" aria-labelledby="portfolio-heading">
              <SectionLabel id="portfolio-heading" number="06" title="Selected work & portfolio" />
              <p>
                Explore WordPress projects, frontend development work, and selected website
                implementations. Work includes WordPress builds, landing pages, responsive UI
                implementation, maintenance, and troubleshooting across business websites.
              </p>
              <div className="resume-portfolio-links">
                <Link to="/#projects" className="text-link">
                  Explore selected projects <Icon aria-hidden="true" size={15} />
                </Link>
                <a
                  href="https://joel-mayol.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="resume-original-portfolio"
                >
                  joel-mayol.vercel.app <Icon aria-hidden="true" size={12} />
                </a>
              </div>
            </section>

            <div className="resume-document-end">
              <span className="tiny-dot" />
              <span>JOEL MAYOL JR.</span>
              <span>WORDPRESS / FRONTEND / SEO</span>
            </div>
          </article>
        </div>
        <div className="resume-bottom-cta">
          <div>
            <span className="eyebrow">THE NEXT CHAPTER</span>
            <h2>
              Let’s build something <span>together.</span>
            </h2>
          </div>
          <Link to="/#contact" className="button">
            Start a conversation <Icon aria-hidden="true" size={16} />
          </Link>
        </div>
      </main>
      <Footer backToTop="#resume-top" />
    </div>
  );
}
