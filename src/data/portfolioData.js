export const PROFILE = {
  name: 'Tejas Deepak Bhalekar',
  shortName: 'Tejas Bhalekar',
  initials: 'TB',
  title: 'Software Developer — Front-End Technology',
  experienceYears: '4+',
  location: 'Mumbai, India',
  email: 'tejasbhalekar21@gmail.com',
  phone: '+91 81696 33612',
  linkedin: 'https://www.linkedin.com/in/tejas-bhalekar-42417b194',
  github: 'https://github.com/tejasbhalekar21',
  availability: 'Open to Frontend / React & Next.js Opportunities',
  summary:
    'Software Developer with 4+ years of experience at Idealake Technologies in front-end technology. Experienced in developing responsive web applications using React.js and Next.js, reusable components, REST API integration, state management, form validation, accessibility improvements, and frontend testing. Familiar with Node.js, Express.js, MySQL, and AI-assisted development tools.',
  roles: [
    'Frontend Software Developer',
    'React.js & Next.js Specialist',
    'FinTech & Banking UI Engineer',
    'Web Accessibility (WCAG) Advocate',
  ],
  highlights: [
    { label: 'Experience', value: '4+ Years', detail: 'Enterprise Frontend' },
    { label: 'Domain Focus', value: 'FinTech & Banking', detail: 'IndusInd, Axis, Hero' },
    { label: 'Core Stack', value: 'React 19 & Next.js', detail: 'TypeScript & Redux' },
    { label: 'Standards', value: 'WCAG & Testing', detail: 'ARIA, Jest & RTL' },
  ],
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const EXPERIENCE = [
  {
    id: 'idealake',
    role: 'Software Developer - Front-End Technology (React.js)',
    company: 'Idealake Technologies',
    period: 'Jul 2022 - Present',
    duration: '4+ Years',
    location: 'Mumbai, India',
    current: true,
    achievements: [
      'Delivered responsive web applications with React.js, Next.js, JavaScript, and TypeScript.',
      'Created reusable UI components and connected REST and headless CMS APIs.',
      'Managed application state with Redux Toolkit and MobX; built validated forms with React Hook Form and Formik.',
      'Contributed frontend features across enterprise banking platforms, financial calculators, and corporate websites.',
      'Enhanced accessibility and inclusive usability with semantic HTML, ARIA attributes, keyboard navigation, focus management, screen-reader support, and contrast-focused styling.',
      'Wrote unit tests with Jest and React Testing Library; managed source control and team collaboration with Git and GitHub.',
    ],
    tech: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'MobX', 'Material UI', 'Jest'],
  },
  {
    id: 'dezignolics',
    role: 'Web Development Intern',
    company: 'Dezignolics Web & Software Development Company',
    period: 'Internship',
    duration: '15 Days',
    location: 'Mumbai, India',
    current: false,
    achievements: [
      'Developed responsive frontend pages with HTML5, CSS3, and media queries.',
      'Redesigned existing websites for improved layout structure and visual consistency.',
      'Built a dedicated Pet Care Veterinary Center website from scratch.',
    ],
    tech: ['HTML5', 'CSS3', 'Responsive Design', 'Media Queries'],
  },
];

export const PROJECT_CATEGORIES = ['All', 'Banking & FinTech', 'Calculators & Housing', 'Corporate Web'];

export const PROJECTS = [
  {
    id: 'gift-city-indusind',
    title: 'Gift City Digital Banking Platform',
    client: 'IndusInd Bank',
    category: 'Banking & FinTech',
    featured: true,
    accent: 'from-cyan-500 to-blue-600',
    liveUrl: 'https://netbanking.giftcity.indusind.bank.in/',
    shortDescription:
      'Accessible digital banking for international customers, with account servicing, beneficiary management, remittances, term deposits, statements, and nominee workflows.',
    overview:
      'Built end-to-end customer workflows for IndusInd Bank’s GIFT City digital banking portal using React, Next.js, and TypeScript with strict WCAG accessibility compliance.',
    highlights: [
      'Delivered responsive account, beneficiary, remittance, term deposit, statement, and nominee workflows.',
      'Connected REST APIs via Axios and built reusable Material UI components with React Hook Form validation and MobX state management.',
      'Strengthened accessibility with semantic HTML, ARIA labels, keyboard navigation, focus management, screen-reader support, and contrast improvements.',
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'Material UI', 'MobX', 'Axios', 'React Hook Form'],
  },
  {
    id: 'indusind-netbanking',
    title: 'IndusInd Bank NetBanking',
    client: 'IndusInd Bank',
    category: 'Banking & FinTech',
    featured: false,
    accent: 'from-blue-500 to-indigo-600',
    liveUrl: 'https://indusnet.indusind.bank.in/login',
    shortDescription:
      'Retail internet banking portal where IndusInd Bank customers access their online banking services.',
    overview:
      'Customer-facing retail banking portal built with React and Vite, using Material UI components and Emotion styling.',
    highlights: [],
    tech: ['React', 'Vite', 'Material UI', 'Emotion'],
  },
  {
    id: 'msme-banking',
    title: 'MSME Internet Banking Platform',
    client: 'IndusInd Bank',
    category: 'Banking & FinTech',
    featured: true,
    accent: 'from-violet-500 to-indigo-600',
    liveUrl: 'https://indiebiz.indusind.bank.in/',
    shortDescription:
      'Corporate internet banking for MSMEs, spanning onboarding, bill payments, remittances, lending, deposits, debit cards, service requests, and multi-level approvals.',
    overview:
      'Engineered modular React 19 workflows for MSME corporate banking operations, pairing Redux Toolkit state orchestration with automated unit tests.',
    highlights: [
      'Built onboarding, account, bill payment, remittance, lending, deposit, debit card, approval, and service request workflows.',
      'Connected REST services with Axios, coordinated shared state with Redux Toolkit, and created reusable Material UI forms with Formik.',
      'Added skip navigation, semantic headings, ARIA labels, focus indicators, and unit tests with Jest and React Testing Library.',
    ],
    tech: ['React 19', 'React Router', 'Redux Toolkit', 'Material UI', 'Axios', 'Formik', 'Jest', 'React Testing Library'],
  },
  {
    id: 'hdfc-calculators',
    title: 'HDFC Bank Financial Calculators',
    client: 'HDFC Bank',
    category: 'Calculators & Housing',
    featured: false,
    accent: 'from-emerald-500 to-teal-600',
    liveUrl: 'https://www.hdfc.bank.in/',
    shortDescription:
      'More than 10 customer-facing calculators for EMI, SIP, deposits, PPF, loan eligibility, APR, and tax benefits, with live INR results and interactive charts.',
    overview:
      'Created responsive financial tools for HDFC Bank enabling retail customers to model loans, investments, and tax savings in real time.',
    highlights: [
      'Created EMI, SIP, FD, RD, PPF, SSY, loan eligibility, APR, average balance, and tax benefit calculators.',
      'Added range sliders, date and account inputs, field validation, dynamic calculations, INR formatting, result tables, and responsive layouts.',
      'Integrated interactive visual breakdowns using Highcharts.',
    ],
    tech: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery', 'Highcharts'],
  },
  {
    id: 'hero-housing',
    title: 'Hero Housing Finance Web Application',
    client: 'Hero Housing Finance',
    category: 'Calculators & Housing',
    featured: false,
    accent: 'from-amber-500 to-orange-600',
    liveUrl: 'https://www.herohousingfinance.com/',
    shortDescription:
      'Multilingual housing-finance journeys for home loans and loans against property, supported by eligibility checks, EMI tools, enquiry forms, and PDF generation.',
    overview:
      'Delivered a localized React web platform supporting home loans and loan-against-property applications across multiple Indian languages.',
    highlights: [
      'Delivered responsive flows for home loans, loan-against-property, EMI calculations, eligibility checks, and property loan applications.',
      'Created multilingual interfaces, interactive calculators, customer enquiry forms, PDF generation, and API integrations.',
      'Established reusable components, route-based navigation, Bootstrap layouts, and localization for multiple Indian languages.',
    ],
    tech: ['React.js', 'React Router', 'Bootstrap', 'REST APIs', 'PDF Generation', 'Localization'],
  },
  {
    id: 'idealake-corporate',
    title: 'Idealake Headless CMS Website',
    client: 'Idealake Technologies',
    category: 'Corporate Web',
    featured: false,
    accent: 'from-sky-500 to-cyan-600',
    liveUrl: 'https://www.idealake.com/',
    shortDescription:
      'Responsive corporate website built with Next.js and React, integrating a headless CMS for reusable layouts and dynamic content publishing.',
    overview:
      'Architected reusable page layouts and dynamic CMS-driven components in Next.js and React to streamline content publishing.',
    highlights: [
      'Implemented a responsive corporate website in Next.js and React with reusable components and modular page layouts.',
      'Connected headless CMS APIs to render dynamic content and separate content management from frontend implementation.',
    ],
    tech: ['Next.js', 'React', 'Headless CMS APIs', 'Responsive Web Design'],
  },
  {
    id: 'interactive-react-portfolio',
    title: 'Interactive Developer Portfolio',
    client: 'Tejas Bhalekar',
    category: 'Portfolio',
    featured: true,
    accent: 'from-cyan-400 via-sky-500 to-violet-500',
    liveUrl: 'https://my-react-portfolio-i8hjdsbaa-tejas-bhalekars-projects.vercel.app/#experience',
    shortDescription:
      'Modular React portfolio featuring a canvas particle background, 3D tilt spotlight cards, kinetic role animations, filterable FinTech projects, and WCAG accessibility.',
    overview:
      'Component-driven React portfolio built to showcase 4+ years of frontend engineering across banking platforms, financial calculators, and accessible UI workflows.',
    highlights: [
      'Structured with reusable UI components, custom hooks for scroll progress and typing effects, and a single CV data source.',
      'Includes interactive category filtering, a keyboard-dismissible project modal, and one-click contact copying.',
      'Deployed on Vercel with responsive layouts and accessible navigation.',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Lucide React', 'Vercel'],
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Frontend Engineering',
    icon: 'Code2',
    accent: 'cyan',
    skills: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap', 'jQuery'],
  },
  {
    title: 'State & UI Libraries',
    icon: 'Layers',
    accent: 'violet',
    skills: ['Redux Toolkit', 'MobX', 'Material UI', 'React Router', 'React Hook Form', 'Formik', 'Highcharts'],
  },
  {
    title: 'Testing & Accessibility',
    icon: 'ShieldCheck',
    accent: 'emerald',
    skills: [
      'Jest',
      'React Testing Library',
      'Semantic HTML',
      'ARIA Attributes',
      'Keyboard Accessibility',
      'Screen Reader Support',
      'WCAG Guidelines',
    ],
  },
  {
    title: 'Backend, APIs & Database',
    icon: 'Server',
    accent: 'blue',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Axios', 'Headless CMS', 'MySQL'],
  },
  {
    title: 'Tools & AI Workflow',
    icon: 'Sparkles',
    accent: 'amber',
    skills: ['Git', 'GitHub', 'Vite', 'VS Code', 'GitHub Copilot', 'ChatGPT', 'AI-assisted Coding & Debugging'],
  },
];

export const EDUCATION = [
  {
    degree: 'Graduation (Bachelor’s Degree)',
    institution: 'Mumbai University',
    year: '2021',
    score: '7.1 CGPI',
  },
  {
    degree: 'Full Stack in Python Development',
    institution: 'ITVEDANT, Mumbai',
    year: 'Certification Training',
    score: 'Completed',
  },
  {
    degree: 'Class XII (HSC)',
    institution: 'Maharashtra Board',
    year: '2018',
    score: '54.91%',
  },
  {
    degree: 'Class X (SSC)',
    institution: 'Maharashtra Board',
    year: '2016',
    score: '71.80%',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Advanced React',
    issuer: 'Coursera',
    url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/IRKGTXFT0E9I',
  },
];
