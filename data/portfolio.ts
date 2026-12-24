export const person = {
  name: 'Biswajit Mohanty',
  title: 'Technical Lead and Full-Stack Architect',
  email: 'biswajit.fullstackdev@gmail.com',
  linkedin: 'https://linkedin.com/in/biswajit01',
  github: 'https://github.com/biswajitmohanty',
  location: 'India',
};

export const showContactForm = false;

const host = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || 'http://localhost:3000';
export const siteUrl = host.startsWith('http') ? host : `https://${host}`;

// Months are 'YYYY-MM'. The career bar is drawn from these. Leave `end` out for the current job.
export const experience = [
  {
    role: 'Technical Lead',
    company: 'Bristlecone',
    start: '2022-09',
    points: [
      'Mentor and guide a team of 12 engineers on architecture and sprint delivery.',
      'Designed a microservices architecture for high-volume financial transactions, with security and compliance controls.',
      'Cut production incidents by 25% through performance tuning and monitoring in Splunk and CloudWatch.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Perforator',
    start: '2020-03',
    end: '2022-07',
    points: [
      'Led end-to-end development of a performance testing platform that simulates high traffic to find bottlenecks before production.',
      'Designed the Spring Boot microservices behind its real-time performance charts.',
      'Cut manual deployment effort by 40% with Jenkins pipelines, and worked with QA and DevOps on zero-downtime releases.',
    ],
  },
  {
    role: 'Senior Developer',
    company: 'HCL Technologies',
    start: '2018-05',
    end: '2020-02',
    points: [
      'Developed and maintained SEPA Instant payment processing for European banks.',
      'Delivered mission-critical releases with global teams, inside strict compliance deadlines.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Betsol',
    start: '2017-06',
    end: '2018-05',
    points: [
      'Built Java and Spring services for SafetyNet, Vistair’s aviation compliance platform.',
      'Resolved critical issues in user acceptance testing and production.',
    ],
  },
  {
    role: 'Developer II',
    company: 'Productive Edge',
    start: '2015-07',
    end: '2017-05',
    points: [
      'Developed healthcare portals for patients and improved their responsive interfaces.',
      'Designed REST APIs and integrated third-party healthcare services.',
    ],
  },
];

export const projects = [
  {
    title: 'FinPay',
    description: 'Payment dashboard with live transaction monitoring, role-based access and webhook logs.',
    tech: 'React, Spring Boot, PostgreSQL, Stripe',
  },
  {
    title: 'ShopTrack',
    description: 'Multi-vendor e-commerce backend with inventory, search and an admin dashboard.',
    tech: 'Spring Boot, React, Redis, Elasticsearch',
  },
  {
    title: 'LinkVault',
    description: 'Bookmarking app that suggests titles and tags for links saved from social platforms.',
    tech: 'React, Supabase, Gemini API',
  },
  {
    title: 'MedConnect',
    description: 'Telehealth booking with video consultations, prescriptions and calendars.',
    tech: 'Next.js, Spring Boot, WebRTC, AWS S3',
  },
  {
    title: 'CloudOps',
    description: 'Infrastructure health dashboard with alerts, error logs and deployment history.',
    tech: 'React, Node.js, TimescaleDB, Docker',
  },
  {
    title: 'TaskFlow',
    description: 'Kanban boards and sprint planning with real-time collaboration.',
    tech: 'React, Spring Boot, WebSocket, AWS S3',
  },
];

export const skills = [
  { area: 'Backend', items: 'Java, Spring Boot, Spring Cloud, Hibernate/JPA, Kafka, REST, GraphQL' },
  { area: 'Cloud and delivery', items: 'AWS (EC2, S3, EKS, Lambda), Docker, Kubernetes, Jenkins, GitHub Actions' },
  { area: 'Data', items: 'PostgreSQL, MySQL, MongoDB, Redis, Elasticsearch' },
  { area: 'Frontend', items: 'React, Next.js, Angular, TypeScript, Tailwind CSS' },
  { area: 'Mobile', items: 'React Native, Flutter' },
  { area: 'Security and operations', items: 'OAuth2, JWT, Splunk, CloudWatch, SonarQube' },
];

export const services = [
  { title: 'Legacy modernization', description: 'Moving monoliths to microservices.' },
  { title: 'Cloud architecture on AWS', description: 'Designing and deploying on EC2, EKS, Lambda and S3.' },
  { title: 'APIs and integrations', description: 'REST and GraphQL, including payments, auth and messaging.' },
  { title: 'Web applications', description: 'React or Angular in front, Spring Boot or Node.js behind.' },
  { title: 'Mobile apps', description: 'iOS and Android from one codebase, in React Native or Flutter.' },
  { title: 'Technical consulting', description: 'Architecture reviews and fractional CTO work.' },
];
