export const professionalStart = { year: 2016, month: 6 };

export const getYearsOfExperience = (date = new Date()) => {
  const years = date.getFullYear() - professionalStart.year;
  const beforeAnniversary = date.getMonth() + 1 < professionalStart.month;
  return Math.max(0, years - Number(beforeAnniversary));
};

const WorkExperience = [
  {
    year: 'Sep 2025 – Present',
    company: 'OGIS Philippines',
    respon: [
      {
        position: 'WordPress Developer (Full-time)',
        year: 'Apr 2026 – Present',
        list: [
          'Develop and maintain WordPress websites, landing pages, and reusable components across multiple sites.',
          'Build Divi-compatible child theme templates and turn Figma designs into responsive layouts.',
          'Troubleshoot theme, plugin, PHP, CSS, and JavaScript issues and support technical SEO and site performance.',
        ],
      },
      {
        position: 'WordPress Developer (Part-time)',
        year: 'Sep 2025 – Apr 2026',
        list: [
          'Built landing pages and site sections using Divi and child theme templates.',
          'Supported WordPress maintenance, security, performance improvements, and Git-based collaboration.',
        ],
      },
    ],
  },
  {
    year: 'Apr 2025 – Feb 2026',
    company: 'Humedit',
    respon: [
      {
        position: 'WordPress Developer',
        year: 'Apr 2025 – Feb 2026',
        list: [
          'Developed and customized WordPress themes, plugins, and responsive websites using PHP, HTML, CSS, and JavaScript.',
          'Managed site maintenance, content updates, security, backups, and performance.',
          'Troubleshot frontend and backend issues and checked cross-browser compatibility.',
          'Collaborated with designers and developers, supported SEO and SEM, and used Git and GitHub for version control.',
        ],
      },
    ],
  },
  {
    year: 'Feb 2019 – Feb 2025',
    company: 'ALFA – Taskeveryday',
    respon: [
      {
        position: 'Team Lead',
        year: 'Sep 2023 – Feb 2025',
        list: [
          'Led and mentored frontend developers and coordinated project requirements, timelines, and quality with stakeholders.',
          'Developed KPI tracking, conducted performance reviews, and addressed delivery risks.',
        ],
      },
      {
        position: 'Quality Assurance',
        year: 'Oct 2021 – Sep 2023',
        list: [
          'Tested email and review widgets for functionality and verified their designs and client assets against mockups.',
          'Checked developer output against project requirements and quality standards.',
        ],
      },
      {
        position: 'Frontend Developer',
        year: 'Feb 2019 – Oct 2021',
        list: [
          'Developed frontend components for email and review widgets from mockups and client requirements.',
          'Reviewed code, tested implementations, and resolved frontend issues.',
        ],
      },
    ],
  },
  {
    year: 'Jun 2016 – Dec 2019',
    company: 'Proweaver, Inc.',
    respon: [
      {
        position: 'Frontend Web Developer',
        year: 'Jun 2016 – Dec 2019',
        list: [
          'Built responsive WordPress websites and interfaces using HTML5, CSS3, and JavaScript.',
          'Translated mockups into mobile-friendly layouts and validated code and cross-browser behavior.',
          'Collaborated with designers and stakeholders and used Git and FileZilla for version control and deployment.',
        ],
      },
    ],
  },
];

export default WorkExperience;
