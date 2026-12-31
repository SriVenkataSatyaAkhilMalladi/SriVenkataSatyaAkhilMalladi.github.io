// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export const profile = {
  name: 'Akhil Malladi',
  shortName: 'Akhil Malladi',
  initials: 'AM',
  title: 'Python Full-Stack Engineer',
  location: 'St. Louis, MO',
  email: 'msvs.akhilsharma@gmail.com',
  linkedin: 'https://linkedin.com/in/akhilmalladi',
  github: '', // e.g. 'https://github.com/your-username'. Leave empty to hide
  // Drop your own photo at public/profile.jpg. If it's missing, initials are shown instead.
  photo: 'profile.jpg',
  resume: 'resume.pdf',
  roles: ['Python Full-Stack Engineer', 'React + FastAPI Builder', 'Data & ETL Engineer', 'GenAI Tools Developer'],
  tagline:
    'I build the software people actually use: React screens, Python APIs, and the data pipelines underneath them, on AWS and Azure. Lately: AI coding agents, MCP servers and RAG.',
  about: [
    'I’m a Python full-stack developer with 7+ years across telecom, state government, higher education and logistics. I work mainly in Python (FastAPI, Flask), React and SQL.',
    'I’m comfortable across the whole stack, from React and Angular screens to REST and GraphQL APIs, ETL pipelines, database design, CI/CD and production support. I’m strongest with data: schema design, indexing and query tuning in PostgreSQL, Oracle, Azure SQL and DB2, plus mainframe-to-cloud migration.',
    'I like working directly with the people who use the software, from network engineers to state claims teams, and turning what they need into working screens and reports. I’ve also mentored junior developers at Verizon and Infosys.',
  ],
}

export const stats = [
  { value: 7, suffix: '+', label: 'Years building software' },
  { value: 4, suffix: '', label: 'Industries served' },
  { value: 99.9, suffix: '%', label: 'Uptime on 5G services', decimals: 1 },
  { value: 6, suffix: '', label: 'Repos run by my AI agent' },
]

export type Job = {
  role: string
  company: string
  location: string
  period: string
  highlights: string[]
  stack: string[]
}

export const experience: Job[] = [
  {
    role: 'Software Engineer III',
    company: 'Spectrum',
    location: 'St. Louis, MO',
    period: 'Oct 2026 – Present',
    highlights: [
      'Develop an internal test automation platform in React and Python that QA teams use to request test data and run web service, performance, device, end-to-end and accessibility tests.',
      'Created an AI coding agent that picks up bug and feature tickets across six repositories, runs ruff and unit tests, and opens GitLab merge requests, with guardrails and an evaluation suite to catch bad fixes.',
      'Extended an MCP server so AI agents can read and update work items, and a RAG service that answers questions from internal documentation using an LLM.',
      'Resolved SAST findings (SQL injection, insecure TLS, a hardcoded token) with bound SQLAlchemy queries and a shared HTTP client; tightened JWT, SAML SSO and token refresh.',
      'Shifted API history writes to background tasks, migrated repositories from Bitbucket to GitLab, and redesigned React data-request screens.',
    ],
    stack: ['React', 'Python', 'MCP', 'RAG', 'SQLAlchemy', 'GitLab', 'Oracle'],
  },
  {
    role: 'Software Engineer',
    company: 'Verizon',
    location: 'Irving, TX',
    period: 'Oct 2025 – Oct 2026',
    highlights: [
      'Partnered with network engineers on 5G home internet, delivering React (Redux Toolkit, React Router) dashboards for device health, signal quality and provisioning status.',
      'Engineered ETL pipelines in Python, Airflow and PySpark, and FastAPI/Flask services that process telemetry from millions of 5G devices and calculate metrics live.',
      'Rewrote the reboot improvement analysis from the ground up, with new logic to estimate how likely a device is to improve after a reboot; introduced location violation detection and fix-effectiveness analysis.',
      'Deployed on AWS (S3, CloudFront, Lambda, EC2, API Gateway, RDS PostgreSQL) with GitHub Actions and CloudWatch alarms, holding 99.9% uptime.',
      'Ran ML models on SageMaker with drift detection and MLflow versioning.',
    ],
    stack: ['React', 'Redux Toolkit', 'FastAPI', 'PySpark', 'Airflow', 'AWS', 'SageMaker'],
  },
  {
    role: 'Systems Programmer II',
    company: 'State of Alaska',
    location: 'Juneau, AK',
    period: 'Sep 2024 – Sep 2025',
    highlights: [
      'Led mainframe-to-cloud migration work on the Unemployment Insurance claims IT team, Department of Labor and Workforce Development.',
      'Modernized legacy mainframe applications into Python (Flask, FastAPI) microservices with a React front end, covering claims intake, validation, routing, adjudication and audit trail.',
      'Automated data migration from DB2 and VSAM to Azure SQL using Python, PySpark, ODBC and Azure Data Factory, orchestrated in Airflow.',
      'Cut reconciliation errors roughly in half with Python scripts that compare legacy and migrated data, documented for state audit.',
      'Developed versioned REST and GraphQL APIs with idempotency and retry logic to stop duplicate filings; built WCAG 2.1 AA accessible screens with role-based access.',
    ],
    stack: ['Flask', 'FastAPI', 'React', 'DB2', 'Azure SQL', 'Data Factory', 'GraphQL'],
  },
  {
    role: 'Application Developer',
    company: 'Northeastern University',
    location: 'Boston, MA',
    period: 'Jan 2023 – Apr 2024',
    highlights: [
      'Developed an internal student housing application for the residential security office in React, Python (FastAPI, Flask) and PostgreSQL.',
      'Devised a Python allocation algorithm that sorts students into their housing, plus staff screens to monitor allocation and occupancy.',
      'Replaced manual spreadsheets across four departments with versioned REST APIs with request validation, pagination and OpenAPI docs.',
      'Reduced data preparation from six hours to under 30 minutes; launched CI/CD with GitHub Actions, Docker, pytest and Jest.',
    ],
    stack: ['React', 'FastAPI', 'PostgreSQL', 'Docker', 'GitHub Actions'],
  },
  {
    role: 'Senior Systems Engineer',
    company: 'Infosys',
    location: 'Chennai, India',
    period: 'Aug 2021 – May 2022',
    highlights: [
      'Delivered an end-to-end logistics application for APL Logistics (Singapore) in Python and Angular on AWS, combining booking, tracking, invoicing and payments.',
      'Developed screens and REST APIs for booking orders, Forwarder’s Cargo Receipts, invoices and payments, backed by Oracle; mentored junior developers.',
    ],
    stack: ['Python', 'Angular', 'AWS', 'Oracle'],
  },
  {
    role: 'Systems Engineer',
    company: 'Infosys',
    location: 'Chennai, India',
    period: 'Aug 2019 – Aug 2021',
    highlights: [
      'Sysco Foods: created a Python and Angular application on AWS and PostgreSQL where clients raise requests and the logistics team tracks inventory.',
      'APL Logistics: developed inventory and shipment tracking showing where ships and orders are.',
      'Diagnosed production issues with Python log-analysis scripts and Git bisect; modeled supply against demand for BI reporting.',
    ],
    stack: ['Python', 'Angular', 'PostgreSQL', 'Oracle', 'SQL'],
  },
]

export type Project = {
  title: string
  org: string
  blurb: string
  impact: string
  tags: string[]
  image: string
}

export const projects: Project[] = [
  {
    title: 'Autonomous AI Coding Agent',
    org: 'Spectrum',
    blurb:
      'An agent that picks up bug and feature tickets across six repositories, runs ruff and unit tests, and opens GitLab merge requests, backed by an MCP server and a RAG service over internal docs.',
    impact: 'Guardrails + eval suite to catch bad fixes',
    tags: ['Python', 'MCP', 'RAG', 'LLM', 'GitLab'],
    image: unsplash('1677442136019-21780ecad995'),
  },
  {
    title: '5G Device Telemetry Platform',
    org: 'Verizon',
    blurb:
      'Live dashboards and pipelines for millions of 5G home-internet devices: signal quality, device health, reboot-improvement prediction and location-violation detection.',
    impact: '99.9% uptime on AWS',
    tags: ['React', 'FastAPI', 'PySpark', 'Airflow', 'AWS'],
    image: unsplash('1451187580459-43490279c0fa'),
  },
  {
    title: 'Mainframe → Cloud Claims Modernization',
    org: 'State of Alaska',
    blurb:
      'Unemployment Insurance claims moved from DB2/VSAM mainframe to Python microservices, a React front end and Azure SQL, with idempotent APIs to stop duplicate filings.',
    impact: '~50% fewer reconciliation errors',
    tags: ['Flask', 'React', 'Azure', 'PySpark', 'GraphQL'],
    image: unsplash('1558494949-ef010cbdcc31'),
  },
  {
    title: 'Student Housing Platform',
    org: 'Northeastern University',
    blurb:
      'Students book housing, request hall changes and raise questions; staff work applications and watch occupancy. A Python allocation algorithm places students.',
    impact: '6 hrs → under 30 min data prep',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Docker'],
    image: unsplash('1460925895917-afdab827c52f'),
  },
  {
    title: 'Application Security Hardening',
    org: 'Spectrum',
    blurb:
      'Closed SAST findings (SQL injection, insecure TLS, a hardcoded token) with bound SQLAlchemy queries and a shared HTTP client; tightened JWT, SAML SSO and token refresh.',
    impact: 'SAST findings resolved',
    tags: ['SQLAlchemy', 'JWT', 'SAML', 'GitLab SAST'],
    image: unsplash('1526374965328-7f61d4dc18c5'),
  },
  {
    title: 'End-to-End Logistics Suite',
    org: 'Infosys · APL Logistics & Sysco',
    blurb:
      'Booking, cargo receipts, shipment tracking, invoicing and payments for a Singapore logistics company, plus an inventory request app for a US food distributor.',
    impact: 'Booking → payment in one app',
    tags: ['Python', 'Angular', 'Oracle', 'AWS'],
    image: unsplash('1586528116311-ad8dd3c8310d'),
  },
]

// Icons come from the open-source Devicon set (cdn.jsdelivr.net/gh/devicons/devicon)
const dev = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/${path}`

export const marquee = [
  { name: 'Python', icon: dev('python/python-original.svg') },
  { name: 'React', icon: dev('react/react-original.svg') },
  { name: 'Java', icon: dev('java/java-original.svg') },
  { name: 'C++', icon: dev('cplusplus/cplusplus-original.svg') },
  { name: 'C', icon: dev('c/c-original.svg') },
  { name: 'JavaScript', icon: dev('javascript/javascript-original.svg') },
  { name: 'TypeScript', icon: dev('typescript/typescript-original.svg') },
  { name: 'FastAPI', icon: dev('fastapi/fastapi-original.svg') },
  { name: 'Flask', icon: dev('flask/flask-original.svg'), invert: true },
  { name: 'Django', icon: dev('django/django-plain.svg'), invert: true },
  { name: 'Node.js', icon: dev('nodejs/nodejs-original.svg') },
  { name: 'Angular', icon: dev('angularjs/angularjs-original.svg') },
  { name: 'Tailwind', icon: dev('tailwindcss/tailwindcss-original.svg') },
  { name: 'Redux', icon: dev('redux/redux-original.svg') },
  { name: 'GraphQL', icon: dev('graphql/graphql-plain.svg') },
  { name: 'PostgreSQL', icon: dev('postgresql/postgresql-original.svg') },
  { name: 'Oracle', icon: dev('oracle/oracle-original.svg') },
  { name: 'MongoDB', icon: dev('mongodb/mongodb-original.svg') },
  { name: 'Redis', icon: dev('redis/redis-original.svg') },
  { name: 'AWS', icon: dev('amazonwebservices/amazonwebservices-plain-wordmark.svg'), invert: true },
  { name: 'Azure', icon: dev('azure/azure-original.svg') },
  { name: 'Azure DevOps', icon: dev('azuredevops/azuredevops-original.svg') },
  { name: 'Bash', icon: dev('bash/bash-original.svg'), invert: true },
  { name: 'Docker', icon: dev('docker/docker-original.svg') },
  { name: 'Kafka', icon: dev('apachekafka/apachekafka-original.svg'), invert: true },
  { name: 'Spark', icon: dev('apachespark/apachespark-original.svg') },
  { name: 'Airflow', icon: dev('apacheairflow/apacheairflow-original.svg') },
  { name: 'GitLab', icon: dev('gitlab/gitlab-original.svg') },
  { name: 'GitHub Actions', icon: dev('githubactions/githubactions-original.svg') },
  { name: 'pytest', icon: dev('pytest/pytest-original.svg') },
]

export const skillGroups = [
  {
    name: 'Languages',
    icon: 'code',
    items: ['Python', 'Java', 'C', 'C++', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'Bash / Shell', 'HTML5 / CSS3'],
  },
  {
    name: 'Frontend',
    icon: 'layout',
    items: ['React (hooks, Context, custom hooks)', 'Redux / Redux Toolkit', 'React Router', 'AngularJS', 'Tailwind CSS', 'Material-UI', 'Axios', 'Vite', 'Webpack', 'Responsive design'],
  },
  {
    name: 'Backend',
    icon: 'server',
    items: ['FastAPI', 'Flask', 'Django REST', 'Node.js / Express', 'REST & GraphQL', 'async/await', 'OpenAPI / Swagger', 'JWT & OAuth2', 'SAML SSO', 'WebSockets', 'Microservices'],
  },
  {
    name: 'AWS',
    icon: 'cloud',
    items: ['EC2', 'S3', 'Lambda', 'API Gateway', 'RDS (PostgreSQL / MySQL)', 'DynamoDB', 'CloudFront', 'Route 53', 'Cognito', 'IAM', 'ECS / Fargate', 'SQS / SNS', 'Step Functions', 'EventBridge', 'CloudWatch', 'SageMaker', 'Bedrock'],
  },
  {
    name: 'Azure',
    icon: 'cloudcog',
    items: ['Azure SQL', 'Data Factory', 'Databricks', 'Synapse Analytics', 'Azure Functions', 'App Service', 'Blob Storage', 'Key Vault', 'Azure DevOps Pipelines', 'Azure OpenAI', 'Azure AI Search', 'Entra ID'],
  },
  {
    name: 'Data',
    icon: 'database',
    items: ['PostgreSQL', 'Oracle', 'DB2', 'MySQL', 'MongoDB', 'Redis', 'SQLAlchemy · Alembic', 'Apache Spark · PySpark', 'Kafka', 'Airflow', 'pandas · NumPy', 'Tableau · Power BI'],
  },
  {
    name: 'GenAI & LLMs',
    icon: 'sparkles',
    items: ['RAG pipelines', 'Prompt engineering', 'Embeddings', 'FAISS', 'Vector databases', 'LLM evaluation & guardrails', 'AWS Bedrock', 'Azure OpenAI', 'OpenAI API', 'Anthropic Claude API', 'Hugging Face', 'MLflow', 'scikit-learn'],
  },
  {
    name: 'Agentic AI',
    icon: 'bot',
    items: ['AI coding agents', 'MCP servers', 'LangChain', 'LangGraph', 'CrewAI', 'LlamaIndex', 'AutoGen', 'Tool / function calling', 'Multi-agent orchestration', 'Agent evals'],
  },
  {
    name: 'AI Dev Tools',
    icon: 'wand',
    items: ['Kiro', 'GitHub Copilot', 'Claude Code', 'Cursor', 'Amazon Q Developer', 'ChatGPT'],
  },
  {
    name: 'Quality & DevOps',
    icon: 'shield',
    items: ['pytest', 'Jest', 'React Testing Library', 'Cypress', 'vitest', 'Load testing', 'ruff · ESLint', 'GitLab SAST', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Docker', 'Linux', 'Git'],
  },
]

export const education = [
  { degree: 'MS, Information Systems', school: 'Northeastern University', place: 'Boston, MA', period: 'Sep 2022 – May 2024' },
  { degree: 'BTech, Electronics & Communication Engineering', school: 'NIT Jalandhar', place: 'India', period: 'Aug 2015 – Jun 2019' },
]
