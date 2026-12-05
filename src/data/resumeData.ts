import profilePhoto from '../assets/profile.jpg';

export interface SkillCategory {
  id: string;
  title: string;
  shortTitle: string;
  accent: 'cyan' | 'crimson';
  span?: 'wide' | 'normal';
  description: string;
  skills: string[];
}

export interface ExperienceHighlight {
  lead?: string;
  text: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  accent: 'cyan' | 'crimson';
  tags: string[];
  highlights: ExperienceHighlight[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  accent: 'cyan' | 'crimson';
  featured?: boolean;
  tags: string[];
  description: string;
  architectureHighlights: string[];
  impactMetrics: { label: string; value: string }[];
}

export interface EducationItem {
  degree: string;
  specialization: string;
  institution: string;
  shortInstitution: string;
  location: string;
  cgpa: string;
  maxCgpa: string;
  cgpaPercentage: number;
}

export const resumeData = {
  personal: {
    name: 'SIDDHESH SHASHIKANT GOPHANE',
    shortName: 'Siddhesh Gophane',
    initials: 'SG',
    photo: profilePhoto,
    headline: 'Frontend / React.js Developer | Associate Software Developer',
    location: 'Pune, Maharashtra, India',
    phone: '+91 7448260255',
    phoneHref: 'tel:+917448260255',
    email: 'siddheshgophane175@gmail.com',
    emailHref: 'mailto:siddheshgophane175@gmail.com',
    availability: 'Open to Senior Frontend & Full-Stack Opportunities',
    summary:
      'Results-driven Frontend & React.js Developer with 2+ years of industry experience (including internship and UI engineering) building scalable, enterprise-grade web and hybrid mobile applications using React.js, TypeScript, JavaScript (ES6+), Vite, and Tailwind CSS. Proven track record delivering complex government and enterprise logistics modules (PDS Logistics, SHG, MahaMahsool), role-based access control (RBAC), dynamic form validations, Excel (.xlsx) reporting workflows, and RESTful API integrations. Skilled in Agile collaboration, performance optimization, and full-stack development with Node.js, Express.js, and PostgreSQL.',
    stats: [
      { label: 'Industry Experience', value: '2+ Yrs' },
      { label: 'UI Templates Engineered', value: '200+' },
      { label: 'Enterprise Portals', value: 'GovTech & PDS' },
      { label: 'B.Tech CGPA', value: '8.35 / 10' },
    ],
  },

  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
  ],

  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      shortTitle: 'Frontend',
      accent: 'cyan',
      span: 'wide',
      description: 'Component-driven UI engineering, strongly typed state management, and modern responsive design systems.',
      skills: [
        'React.js (v18)',
        'TypeScript',
        'JavaScript (ES6+)',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Radix UI',
        'Bootstrap',
        'React Router',
        'Context API',
        'React Hooks',
      ],
    },
    {
      id: 'mobile-build',
      title: 'Mobile & Build Tools',
      shortTitle: 'Mobile & Build',
      accent: 'crimson',
      span: 'normal',
      description: 'Hybrid mobile packaging, blazing-fast bundling, CI pipelines, and version control workflows.',
      skills: [
        'Capacitor (Hybrid Mobile Apps)',
        'Vite',
        'Node.js',
        'npm',
        'Gradle',
        'Git',
        'GitHub',
        'Gitea',
      ],
    },
    {
      id: 'backend-db',
      title: 'Backend & Database',
      shortTitle: 'Backend & DB',
      accent: 'cyan',
      span: 'normal',
      description: 'RESTful backend architecture, relational data modeling, and seamless client-server integrations.',
      skills: [
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'RESTful APIs',
        'JSON',
        'CRUD Operations',
        'Appwrite',
      ],
    },
    {
      id: 'data-forms',
      title: 'Data, Forms & Validation',
      shortTitle: 'Data & Forms',
      accent: 'crimson',
      span: 'wide',
      description: 'Enterprise-grade schema integrity, multi-role security gating, and spreadsheet reporting automation.',
      skills: [
        'Zod Schema Validation',
        'SheetJS (@e965/xlsx) Excel Export',
        'Role-Based Access Control (RBAC)',
        'Dynamic Filtering',
      ],
    },
    {
      id: 'testing-workflow',
      title: 'Testing, Debugging & Workflow',
      shortTitle: 'Testing & Agile',
      accent: 'cyan',
      span: 'normal',
      description: 'Cross-browser quality assurance, API diagnostics, and Agile sprint execution.',
      skills: [
        'Postman',
        'Chrome DevTools',
        'Cross-Browser Compatibility',
        'Responsive Web Design',
        'Jira',
        'Redmine',
        'Agile/Scrum',
      ],
    },
    {
      id: 'ai-tools',
      title: 'AI & Productivity Tools',
      shortTitle: 'AI & Tooling',
      accent: 'crimson',
      span: 'normal',
      description: 'Modern AI-accelerated development, rapid prototyping, and automated code synthesis.',
      skills: [
        'GitHub Copilot',
        'ChatGPT',
        'Google Stitch',
        'AI-Assisted Code Generation',
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      id: 'associate-software-developer',
      role: 'Associate Software Developer',
      company: 'Shaurya Technosoft Pvt. Ltd.',
      location: 'Pune',
      period: 'Sep 2025 – Present',
      current: true,
      accent: 'cyan',
      tags: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Radix UI', 'Capacitor', 'SheetJS', 'RBAC'],
      highlights: [
        {
          lead: 'PDS Logistics System',
          text: 'Engineered core frontend modules for the PDS Logistics Web & Mobile Application (Transporter Module) using React 18, TypeScript, Vite, Tailwind CSS, Radix UI, and Capacitor.',
        },
        {
          lead: 'Role-Based Registers & Directories',
          text: 'Implemented role-based access control (RBAC) and dynamic filtering across Inward Registers, FPS Directory, WIHS Directory (blocked-status filters), and Storage Units for Admin, DSO, and Godown Manager roles.',
        },
        {
          lead: 'Reporting & Data Exports',
          text: 'Built automated Excel (.xlsx) data export pipelines for Inward Registers and FPS Directories using SheetJS (@e965/xlsx), streamlining operational reporting for district-level supply chain stakeholders.',
        },
        {
          lead: 'Data Integrity & Form Validation',
          text: 'Enforced strict client-side form validations and save-blocking gates—including Indian PIN code verification, 18+ employee age/DOB restrictions, email format checks, and past financial year constraints—reducing invalid form submissions.',
        },
        {
          lead: 'Platform Modernization & SHG Project',
          text: 'Led major dependency and platform upgrades across React Day Picker v10, Lucide React v1, Capacitor v9, Node 26 CI pipelines, and Gradle/AGP build configurations while resolving QA defects in collaboration with testing teams.',
        },
        {
          lead: 'SHG Web Application',
          text: 'Developed modular, reusable React UI components and integrated RESTful APIs for the Self-Help Group (SHG) management platform, enhancing application responsiveness and maintainability.',
        },
      ],
    },
    {
      id: 'ui-designer-frontend-developer',
      role: 'UI Designer & Frontend Developer',
      company: 'Shaurya Technosoft Pvt. Ltd.',
      location: 'Pune',
      period: 'Jul 2024 – Sep 2025',
      accent: 'crimson',
      tags: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Bootstrap', 'REST APIs', 'GovTech'],
      highlights: [
        {
          text: 'Designed and developed responsive, accessible web interfaces for government and enterprise portals including ShivSankalp and MahaMahsool using HTML5, CSS3, JavaScript, Bootstrap, and React.js.',
        },
        {
          text: 'Translated complex functional requirements into intuitive multi-screen user workflows, ensuring seamless cross-browser and cross-device compatibility across desktop and mobile viewports.',
        },
        {
          text: 'Collaborated closely with backend engineers and QA teams to integrate REST APIs, standardize UI design systems, and optimize page load performance.',
        },
      ],
    },
    {
      id: 'web-development-intern',
      role: 'Web Development Intern',
      company: 'Shaurya Technosoft Pvt. Ltd.',
      location: 'Pune',
      period: 'Mar 2024 – Jun 2024',
      accent: 'cyan',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Mobile-First UI'],
      highlights: [
        {
          text: 'Built and optimized 200+ reusable, mobile-first UI templates and responsive components using modern HTML5, CSS3, JavaScript, and React.js.',
        },
        {
          text: 'Improved cross-browser rendering consistency and frontend performance across internal and client-facing web applications.',
        },
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'pds-logistics',
      title: 'PDS Logistics Web & Mobile Application',
      subtitle: 'Enterprise Project',
      category: 'Enterprise GovTech & Hybrid Mobile',
      accent: 'cyan',
      featured: true,
      tags: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Radix UI', 'Capacitor', 'SheetJS'],
      description:
        'Developed end-to-end transporter phase modules featuring multi-role register views, storage unit search, blocked-status directory filtering, strict business-rule form validations, and one-click .xlsx report exports.',
      architectureHighlights: [
        'Multi-role RBAC views tailored for Admin, DSO, and Godown Manager workflows across web and Capacitor hybrid mobile builds.',
        'Dynamic filtering and search engines for Inward Registers, FPS Directory, WIHS Directory (including blocked-status filters), and Storage Units.',
        'Zero-tolerance save-blocking validation gates covering Indian PIN codes, 18+ employee age/DOB checks, email syntax, and past financial year constraints.',
        'Client-side SheetJS (@e965/xlsx) export pipeline generating structured district-level operational Excel workbooks in one click.',
      ],
      impactMetrics: [
        { label: 'Target Platforms', value: 'Web + Mobile' },
        { label: 'Access Control', value: '3-Tier RBAC' },
        { label: 'Reporting Engine', value: '1-Click .xlsx' },
      ],
    },
    {
      id: 'employee-management',
      title: 'Employee Management System',
      subtitle: 'Full-Stack CRUD Application',
      category: 'Full-Stack Enterprise Tooling',
      accent: 'crimson',
      tags: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL'],
      description:
        'Built a full-stack CRUD web application with RESTful API integration, structured employee records management, search/filter controls, and responsive UI components.',
      architectureHighlights: [
        'Strongly typed React + TypeScript frontend communicating with a modular Express.js REST API layer.',
        'Normalized PostgreSQL relational schema backing reliable Create, Read, Update, and Delete workflows.',
        'Real-time search, multi-field filtering, and responsive table/card layouts for HR and operations teams.',
      ],
      impactMetrics: [
        { label: 'Architecture', value: 'Full-Stack' },
        { label: 'Database', value: 'PostgreSQL' },
        { label: 'API Layer', value: 'RESTful CRUD' },
      ],
    },
    {
      id: 'ecommerce-web-app',
      title: 'E-Commerce Web Application',
      subtitle: 'Storefront & Checkout Flow',
      category: 'Frontend Commerce Architecture',
      accent: 'cyan',
      tags: ['React.js', 'JavaScript (ES6+)', 'Context API', 'REST APIs', 'CSS3'],
      description:
        'Engineered dynamic product catalogs, global state cart management, and multi-step checkout workflows integrated with backend REST APIs.',
      architectureHighlights: [
        'Centralized Context API cart store supporting live quantity mutations, price breakdowns, and persistent session UX.',
        'Dynamic category filtering and responsive catalog browsing backed by asynchronous REST API endpoints.',
        'Guided multi-step checkout flow with progressive validation and order summary confirmation.',
      ],
      impactMetrics: [
        { label: 'State Engine', value: 'Context API' },
        { label: 'Checkout UX', value: 'Multi-Step' },
        { label: 'Catalog', value: 'REST-Driven' },
      ],
    },
    {
      id: 'weather-forecast-app',
      title: 'Real-Time Weather Forecast Application',
      subtitle: 'Live Meteorological Dashboard',
      category: 'Live Data Visualization',
      accent: 'crimson',
      tags: ['React.js', 'React Hooks', 'JavaScript', 'OpenWeather REST API'],
      description:
        'Created a responsive weather dashboard consuming live meteorological REST APIs to display real-time forecasts, location search, and adaptive UI states.',
      architectureHighlights: [
        'Custom React Hooks orchestrating live OpenWeather API queries with clean loading, empty, and error fallback states.',
        'Instant city and location search surfacing temperature, humidity, wind metrics, and multi-interval forecasts.',
        'Adaptive visual atmosphere shifting dynamically to match live meteorological conditions across viewports.',
      ],
      impactMetrics: [
        { label: 'Data Source', value: 'OpenWeather API' },
        { label: 'State Layer', value: 'React Hooks' },
        { label: 'UI Mode', value: 'Adaptive Live' },
      ],
    },
  ] as ProjectItem[],

  education: {
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Electronics & Telecommunication Engineering',
    institution: 'Padmabhooshan Vasantraodada Patil Institute of Technology (PVPIT)',
    shortInstitution: 'PVPIT, Sangli',
    location: 'Sangli, Maharashtra',
    cgpa: '8.35',
    maxCgpa: '10',
    cgpaPercentage: 83.5,
  } as EducationItem,
};
