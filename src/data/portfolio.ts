export type SkillCategory =
  | 'Programming'
  | 'Web Development'
  | 'Cloud & DevOps'
  | 'Machine Learning';

export interface SkillItem {
  id: string;
  code: string;
  name: string;
  category: SkillCategory;
  description: string;
  experience: string;
  relatedProjects: string[];
  defaultProficiencyNote: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  repoUrl?: string;
  repoLabel: string;
  liveDemoNote: string;
}

export interface BuildLogItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  verifiedDate?: string;
  description: string;
  stack: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  actionText: string;
}

/**
 * Centralized portfolio data for Milan Sunny (MILAN).
 * All personal details, education, skills, projects, timeline entries,
 * and verified links live here.
 */
export const OWNER_PROFILE = {
  brand: 'MILAN',
  name: 'Milan Sunny',
  firstName: 'MILAN',
  lastName: 'SUNNY',
  systemTag: 'SYSTEM // MILAN SUNNY',
  tagline: 'NOT BUILT TO FOLLOW.\nBUILT TO CREATE.',
  introSubtitle: 'Developer. Explorer. Problem Solver.',
  heroTitleLines: ['I BUILD THINGS', 'THAT COME ALIVE.'],
  heroIntro:
    'Information Technology student exploring software development, cloud technology, DevOps, and creative digital experiences.',
  identity: 'Developer | Explorer | Tech Enthusiast',
  systemStatus: 'ONLINE',
  location: 'Kerala, India',
  aboutParagraphs: [
    'I am an Information Technology student who enjoys exploring technology, developing applications, solving problems, and turning creative ideas into real projects.',
    'I am interested in programming, software development, cloud computing, DevOps, machine learning, and interactive experiences.',
    'I believe the best way to learn technology is to build something with it.',
  ],
} as const;

export const EDUCATION_DATA = {
  degree: 'BTech — Information Technology',
  college: 'Viswajyothi Engineering College, Vazhakulam',
  university: 'APJ Abdul Kalam Technological University',
  expectedGraduation: '2028',
} as const;

export const VERIFIED_STATS = [
  {
    id: 'stat-grad',
    label: 'EXPECTED GRADUATION',
    value: '2028',
    detail: 'BTech IT // KTU',
  },
  {
    id: 'stat-skills',
    label: 'INDEXED TOOLKIT',
    value: '12',
    detail: 'Core Technologies',
  },
  {
    id: 'stat-projects',
    label: 'FEATURED BUILDS',
    value: '03',
    detail: 'Interactive Dossiers',
  },
  {
    id: 'stat-domains',
    label: 'CORE DISCIPLINES',
    value: '04',
    detail: 'Dev · Web · Cloud · ML',
  },
] as const;

export const SKILL_CATEGORIES: readonly ('All' | SkillCategory)[] = [
  'All',
  'Programming',
  'Web Development',
  'Cloud & DevOps',
  'Machine Learning',
];

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'skill-c',
    code: 'SYS-01',
    name: 'C',
    category: 'Programming',
    description:
      'Low-level procedural language used to master memory layouts, pointers, and algorithmic problem solving.',
    experience: 'Core Information Technology academic labs and foundational data structure implementations.',
    relatedProjects: ['BTech IT Core Coursework'],
    defaultProficiencyNote: 'Click to assign level',
  },
  {
    id: 'skill-python',
    code: 'SYS-02',
    name: 'Python',
    category: 'Programming',
    description:
      'Versatile primary language powering Flask web services, automation scripts, data cleaning, and ML workflows.',
    experience: 'Built the Flask task management backend and end-to-end Loan Default Prediction scripts.',
    relatedProjects: ['Docker Flask To-Do App', 'Loan Default Prediction'],
    defaultProficiencyNote: 'Click to assign level',
  },
  {
    id: 'skill-html',
    code: 'WEB-01',
    name: 'HTML',
    category: 'Web Development',
    description:
      'Semantic document structure forming the accessible backbone of interactive web interfaces.',
    experience: 'Structured browser games and responsive web portfolio architectures.',
    relatedProjects: ['Useless Guardian Octopus'],
    defaultProficiencyNote: 'Click to assign level',
  },
  {
    id: 'skill-css',
    code: 'WEB-02',
    name: 'CSS',
    category: 'Web Development',
    description:
      'Precision layout, grid architecture, motion transitions, and atmospheric dark visual styling.',
    experience: 'Crafted character animations and brutalist cybernetic UI systems.',
    relatedProjects: ['Useless Guardian Octopus', 'MILAN Portfolio'],
    defaultProficiencyNote: 'Click to assign level',
  },
  {
    id: 'skill-js',
    code: 'WEB-03',
    name: 'JavaScript',
    category: 'Web Development',
    description:
      'Event-driven browser runtime enabling real-time state reactions, DOM choreography, and interactive experiences.',
    experience: 'Implemented reactive game logic for Useless Guardian Octopus and interactive frontend components.',
    relatedProjects: ['Useless Guardian Octopus', 'MILAN Portfolio'],
    defaultProficiencyNote: 'Click to assign level',
  },
  {
    id: 'skill-aws',
    code: 'OPS-01',
    name: 'AWS',
    category: 'Cloud & DevOps',
    description:
      'Cloud infrastructure platform explored for hosting applications, compute provisioning, and deployment workflows.',
    experience: 'Hands-on cloud computing exploration and architecture practice.',
    relatedProjects: ['Cloud Computing Labs'],
    defaultProficiencyNote: 'Click to assign level',
  },
  {
    id: 'skill-docker',
    code: 'OPS-02',
    name: 'Docker',
    category: 'Cloud & DevOps',
    description:
      'Container runtime packaging Python applications and dependencies into portable, reproducible images.',
    experience: 'Containerized Flask To-Do App using python:3.10-slim Dockerfile and Docker Compose.',
    relatedProjects: ['Docker Flask To-Do App'],
    defaultProficiencyNote: 'Click to assign level',
  },
  {
    id: 'skill-ansible',
    code: 'OPS-03',
    name: 'Ansible',
    category: 'Cloud & DevOps',
    description:
      'Agentless automation tool explored for repeatable server configuration and deployment orchestration.',
    experience: 'DevOps configuration automation exploration and playbook practice.',
    relatedProjects: ['DevOps Automation Practice'],
    defaultProficiencyNote: 'Click to assign level',
  },
  {
    id: 'skill-pandas',
    code: 'ML-01',
    name: 'Pandas',
    category: 'Machine Learning',
    description:
      'Tabular data analysis toolkit used for inspecting, filtering, and transforming structured datasets.',
    experience: 'Processed and engineered features from loan datasets in Loan Default Prediction.',
    relatedProjects: ['Loan Default Prediction'],
    defaultProficiencyNote: 'Click to assign level',
  },
  {
    id: 'skill-sklearn',
    code: 'ML-02',
    name: 'Scikit-learn',
    category: 'Machine Learning',
    description:
      'Machine learning framework powering train/test splitting, preprocessing pipelines, and model evaluation.',
    experience: 'Trained and evaluated binary classification workflows for loan default risk.',
    relatedProjects: ['Loan Default Prediction'],
    defaultProficiencyNote: 'Click to assign level',
  },
  {
    id: 'skill-logreg',
    code: 'ML-03',
    name: 'Logistic Regression',
    category: 'Machine Learning',
    description:
      'Interpretable supervised classification algorithm estimating binary default probabilities via sigmoid scoring.',
    experience: 'Applied as the core predictive classifier in Loan Default Prediction.',
    relatedProjects: ['Loan Default Prediction'],
    defaultProficiencyNote: 'Click to assign level',
  },
  {
    id: 'skill-preproc',
    code: 'ML-04',
    name: 'Data preprocessing',
    category: 'Machine Learning',
    description:
      'Cleaning missing records, encoding categorical attributes, and scaling features before model training.',
    experience: 'Built the data preparation pipeline preceding Logistic Regression training.',
    relatedProjects: ['Loan Default Prediction'],
    defaultProficiencyNote: 'Click to assign level',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'project-octopus',
    number: 'PROJECT 01',
    title: 'USELESS GUARDIAN OCTOPUS',
    category: 'INTERACTIVE BROWSER GAME',
    tagline: 'Playful Useless-Box-Inspired Interactive Character System',
    description:
      'An interactive useless-box-inspired game featuring an octopus character that reacts to user button interactions.',
    highlights: [
      'Reactive button-and-switch loop inspired by mechanical useless boxes',
      'Animated octopus character with expressive eye tracking and tentacle sweeps',
      'Escalating personality states and dynamic response messages on repeated clicks',
      'Built purely with HTML, CSS animations, and JavaScript state control',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    repoLabel: 'GITHUB PROFILE // MILAN41SY',
    liveDemoNote: 'Interactive playable simulation embedded directly in this showcase.',
  },
  {
    id: 'project-docker-flask',
    number: 'PROJECT 02',
    title: 'DOCKER FLASK TO-DO APP',
    category: 'CONTAINERIZED WEB APPLICATION',
    tagline: 'Portable Python Flask Service Orchestrated with Docker Compose',
    description:
      'A Flask-based task management application containerized using Docker.',
    highlights: [
      'Lightweight Python Flask server handling task routes (/, /add, /delete/<index>) on port 5000',
      'Multi-layer Dockerfile built on python:3.10-slim with isolated dependency installation',
      'Docker Compose service definition (python-todo-app) with port binding 5000:5000 and restart policy',
      'Verified source repository hosted on GitHub under Milan41Sy/python--todo--docker',
    ],
    technologies: ['Python', 'Flask', 'Docker', 'Docker Compose'],
    repoUrl: 'https://github.com/Milan41Sy/python--todo--docker',
    repoLabel: 'GITHUB REPO // PYTHON--TODO--DOCKER',
    liveDemoNote: 'Interactive container architecture & task runtime simulation included.',
  },
  {
    id: 'project-loan-default',
    number: 'PROJECT 03',
    title: 'LOAN DEFAULT PREDICTION',
    category: 'MACHINE LEARNING PIPELINE',
    tagline: 'Structured Financial Data Preprocessing & Binary Risk Classification',
    description:
      'A machine learning project that analyzes loan-related data to predict potential loan defaults.',
    highlights: [
      'Tabular data exploration and cleaning using Pandas DataFrames',
      'Feature preprocessing workflow handling missing values, encoding, and normalization',
      'Supervised binary classification trained with Scikit-learn Logistic Regression',
      'Evaluates applicant risk factors to surface probability-based default predictions',
    ],
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Logistic Regression', 'Data preprocessing'],
    repoLabel: 'GITHUB PROFILE // MILAN41SY',
    liveDemoNote: 'Interactive 4-stage ML workflow & sigmoid risk sandbox included.',
  },
];

export const BUILD_LOG_DATA: BuildLogItem[] = [
  {
    id: 'log-education',
    index: '01',
    tag: 'EDUCATION',
    title: 'Information Technology Foundation',
    verifiedDate: 'EXPECTED GRADUATION: 2028',
    description:
      'Pursuing BTech in Information Technology at Viswajyothi Engineering College, Vazhakulam under APJ Abdul Kalam Technological University.',
    stack: ['BTech IT', 'KTU', 'IT Core'],
  },
  {
    id: 'log-programming',
    index: '02',
    tag: 'PROGRAMMING PRACTICE',
    title: 'Procedural Logic & Python Scripting',
    description:
      'Developing algorithmic thinking and problem-solving discipline through C programming fundamentals alongside versatile Python scripting.',
    stack: ['C', 'Python', 'Problem Solving'],
  },
  {
    id: 'log-web',
    index: '03',
    tag: 'WEB DEVELOPMENT',
    title: 'Interactive Frontend Systems',
    description:
      'Building semantic layouts, custom visual styling, and responsive browser interactivity with HTML, CSS, and JavaScript.',
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'log-game',
    index: '04',
    tag: 'GAME EXPERIMENTS',
    title: 'Useless Guardian Octopus',
    description:
      'Experimenting with playful state machines, character reactions, and tentacle choreography in an interactive useless-box browser game.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Animation'],
  },
  {
    id: 'log-docker',
    index: '05',
    tag: 'CONTAINERIZATION',
    title: 'Docker & Flask Micro-Services',
    description:
      'Packaging a Python Flask task manager into reproducible Docker images with Dockerfile and Docker Compose port orchestration.',
    stack: ['Docker', 'Flask', 'Python'],
  },
  {
    id: 'log-cloud',
    index: '06',
    tag: 'CLOUD & DEVOPS',
    title: 'AWS & Ansible Exploration',
    description:
      'Exploring cloud architecture concepts on AWS and repeatable infrastructure configuration workflows using Ansible.',
    stack: ['AWS', 'Ansible', 'DevOps'],
  },
  {
    id: 'log-ml',
    index: '07',
    tag: 'MACHINE LEARNING',
    title: 'Predictive Pipelines & Classification',
    description:
      'Applying Pandas data manipulation, preprocessing pipelines, and Scikit-learn Logistic Regression to model loan default risk.',
    stack: ['Pandas', 'Scikit-learn', 'Logistic Regression'],
  },
];

export const CONTACT_DATA = {
  email: 'milansunny83@gmail.com',
  mailto: 'mailto:milansunny83@gmail.com',
  location: 'Kerala, India',
  githubUrl: 'https://github.com/Milan41Sy',
  githubHandle: 'github.com/Milan41Sy',
  linkedinUrl: 'https://www.linkedin.com/in/milan-sunny-465373337/',
  linkedinHandle: 'linkedin.com/in/milan-sunny-465373337',
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GITHUB',
    handle: 'Milan41Sy',
    url: CONTACT_DATA.githubUrl,
    actionText: 'GITHUB',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    handle: 'milan-sunny-465373337',
    url: CONTACT_DATA.linkedinUrl,
    actionText: 'LINKEDIN',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'journey', label: 'JOURNEY' },
  { id: 'playground', label: 'PLAYGROUND' },
  { id: 'contact', label: 'CONTACT' },
] as const;
