export const person = {
  name: 'Biswajit Mohanty',
  title: 'Solution Architect',
  email: 'biswajit.fullstackdev@gmail.com',
  linkedin: 'https://linkedin.com/in/biswajit01',
  github: 'https://github.com/biswajitmohanty',
  resume: '/Biswajit-Mohanty-resume.pdf',
};

export const showContactForm = false;

const host = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || 'http://localhost:3000';
export const siteUrl = host.startsWith('http') ? host : `https://${host}`;

// Months are 'YYYY-MM'. The career bar is drawn from these. Leave `end` out for the current job.
export const experience = [
  {
    role: 'Solution Architect',
    company: 'Bristlecone',
    start: '2022-09',
    points: [
      'Lead a data, backend and frontend team, and define the roadmap for the planning platform.',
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
      'Built its Angular dashboard, streaming live throughput, latency and error rates over WebSockets from Spring Boot microservices.',
      'Automated deployments with Jenkins pipelines, and worked with QA and DevOps on zero-downtime releases.',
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

export const education = {
  degree: 'Bachelor of Technology, Electronics and Telecommunication',
  school: 'National Institute of Science and Technology',
  year: '2013',
};

export const skills = [
  { area: 'Languages', items: 'Java 17, TypeScript, JavaScript, Python, SQL' },
  { area: 'Backend', items: 'Spring Boot, Spring Cloud, Spring Security, Micronaut, Hibernate/JPA, REST, Kafka' },
  { area: 'Frontend', items: 'Angular, RxJS, Bootstrap, JSP' },
  { area: 'Cloud and delivery', items: 'AWS, GCP, Docker, Kubernetes, Jenkins' },
  { area: 'Data', items: 'SAP HANA Cloud, BigQuery, Oracle, MySQL, Elasticsearch' },
  { area: 'Security, testing and monitoring', items: 'OAuth2, JWT, JUnit, TestNG, JMeter, SonarQube, Splunk' },
];

export const services = [
  { title: 'Legacy modernization', description: 'Moving monoliths to microservices.' },
  { title: 'Cloud architecture', description: 'Designing cloud-native systems and moving existing ones to AWS.' },
  { title: 'APIs and integrations', description: 'REST services, including payments and authentication.' },
  { title: 'Web applications', description: 'Angular in front, Spring Boot behind.' },
  { title: 'Technical consulting', description: 'Architecture reviews and fractional CTO work.' },
];
