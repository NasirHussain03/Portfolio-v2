export type RoleLensId = 'all' | 'ai-llm' | 'full-stack' | 'annotation';

export type ProjectCategory = 'all' | 'ai-cv' | 'full-stack' | 'automation';

export interface RoleLens {
  id: RoleLensId;
  label: string;
  shortLabel: string;
  headline: string;
  summary: string;
  targetTitles: string[];
  highlightedSkillGroups: string[];
  recruiterPitch: string;
}

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  featured: boolean;
  repoUrl: string;
  liveUrl?: string;
  stack: string[];
  relevantRoles: RoleLensId[];
  summary: string;
  architectureHighlights: string[];
  engineeringDecisions: string[];
  metrics: { label: string; value: string }[];
  diagramType: 'fire-detection' | 'taskpilot' | 'stockflow' | 'omnidownloader' | 'genai-chat' | 'taskmanager';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  engagement: string;
  relevantRoles: RoleLensId[];
  summary: string;
  highlights: string[];
  focusAreas: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  relevantRoles: RoleLensId[];
  items: string[];
}

export type CertificationCategory = 'all' | 'ai-cloud' | 'software-ai' | 'honors';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  domain: string;
  category: Exclude<CertificationCategory, 'all'>;
  credentialId?: string;
  highlight?: string;
  assetUrl: string;
  previewImageUrl: string;
  assetType: 'pdf' | 'image';
  verifyUrl?: string;
}

export const RESUME_ASSET_PATH =
  '/assets/aistudio/MD_Nasir_Hussain_Resume.pdf';

export const RESUME_DOWNLOAD_FILENAME = 'MD_Nasir_Hussain_Resume.pdf';

export const PROFILE_IMAGE_PATH = '/assets/aistudio/Nasir_Pic_a32578fb.jpeg';

export const PROFILE = {
  fullName: 'Md Nasir Hussain',
  brandName: 'Md Nasir Hussain',
  title: 'Computer Science Engineer',
  location: 'Gurgaon, Haryana, India',
  email: 'er.inasirhussain@gmail.com',
  phone: '+91 7541989181',
  githubUrl: 'https://github.com/NasirHussain03/',
  githubHandle: 'NasirHussain03',
  linkedinUrl: 'https://www.linkedin.com/in/nasir-hussain-ai/',
  linkedinHandle: 'nasir-hussain-ai',
  availability: 'Open to AI, LLM Post-Training, Full-Stack & Data Specialist roles',
  degree: 'B.Tech in Computer Science & Engineering',
  university: 'Quantum University, Roorkee, Uttarakhand',
  graduationPeriod: '2022 – June 2026',
  cgpa: '8.53 / 10',
  award: '2x Consecutive Department Topper',
  awardDetail:
    'Awarded Department Topper for two consecutive academic years for maintaining the highest CGPA/percentage in the Computer Science & Engineering department.',
};

export const ROLE_LENSES: RoleLens[] = [
  {
    id: 'all',
    label: 'All Engineering',
    shortLabel: 'Overview',
    headline: 'Building reliable AI systems, evaluation pipelines, and full-stack software.',
    summary:
      'Computer Science & Engineering graduate (8.53 CGPA, 2x Department Topper) with production hands-on experience spanning LLM post-training, multi-hop reasoning evaluation, computer vision inference, and full-stack web engineering.',
    targetTitles: [
      'AI / ML Engineer',
      'LLM Post-Training Specialist',
      'Full-Stack Software Engineer',
      'AI Data & Evaluation Specialist',
    ],
    highlightedSkillGroups: ['ai-llm', 'full-stack', 'languages', 'cloud-db', 'cs-core'],
    recruiterPitch:
      'Rare cross-functional blend: ships production React/Node/FastAPI software while actively running LLM benchmark evaluations, Supervised Fine-Tuning (SFT), and golden trajectory datasets.',
  },
  {
    id: 'ai-llm',
    label: 'AI & LLM Post-Training',
    shortLabel: 'AI & LLMs',
    headline: 'Advancing LLM reasoning through benchmark evaluation, SFT, and applied vision.',
    summary:
      'Hands-on LLM Post Training Expert at Ethara AI and AI Trainer at Handshake AI, executing multi-model benchmark workflows, Supervised Fine-Tuning (SFT), and real-time PyTorch / YOLOv8 inference systems.',
    targetTitles: [
      'LLM Post-Training Engineer',
      'Applied AI Engineer',
      'AI Evaluation Engineer',
      'Computer Vision / ML Engineer',
    ],
    highlightedSkillGroups: ['ai-llm', 'languages', 'cs-core'],
    recruiterPitch:
      'Directly experienced in SFT data generation, failure-mode auditing across foundation models, and deploying PyTorch + FastAPI inference backends.',
  },
  {
    id: 'full-stack',
    label: 'Full-Stack Software',
    shortLabel: 'Full-Stack',
    headline: 'Architecting secure REST APIs, RBAC platforms, and modern React applications.',
    summary:
      'Full-stack developer building cloud-deployed web applications with React 19, Node.js, Express, FastAPI, MongoDB, and SQL—backed by strong algorithms, JWT authentication, and clean monorepo deployments.',
    targetTitles: [
      'Full-Stack Software Engineer',
      'Backend Engineer (Python / Node.js)',
      'Frontend Engineer (React)',
      'Software Development Engineer (SDE)',
    ],
    highlightedSkillGroups: ['full-stack', 'cloud-db', 'languages', 'cs-core'],
    recruiterPitch:
      'Ships complete end-to-end applications—from JWT/RBAC API architecture and database modeling to Railway/Vercel cloud deployments.',
  },
  {
    id: 'annotation',
    label: 'AI Data & Annotation',
    shortLabel: 'Annotation',
    headline: 'Designing golden trajectories and high-signal datasets that minimize hallucinations.',
    summary:
      'Experienced AI Trainer and Data Annotator across Handshake AI, Ethara AI, and Ikram Solutions—crafting multi-hop reasoning prompts, multi-source verified references, and rigorous safety/policy audits.',
    targetTitles: [
      'AI Trainer / RLHF Specialist',
      'Prompt & Reasoning Engineer',
      'LLM Data Quality Analyst',
      'AI Safety & Evaluation Specialist',
    ],
    highlightedSkillGroups: ['ai-llm', 'languages'],
    recruiterPitch:
      'Proven track record establishing standardized golden trajectories, auditing edge cases and bias, and translating model failure analysis into cleaner training iterations.',
  },
];

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '8.53 / 10',
    label: 'B.Tech CSE CGPA',
    context: 'Quantum University · 2022–2026',
  },
  {
    value: '2x Consecutive',
    label: 'Department Topper',
    context: 'Highest academic rank in CSE',
  },
  {
    value: '3 AI Engagements',
    label: 'Industry AI Experience',
    context: 'Ethara AI · Handshake AI · Ikram Solutions',
  },
  {
    value: '17 Public Repos',
    label: 'Open-Source GitHub',
    context: 'Full-Stack, Computer Vision & GenAI',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fire-human-detection',
    title: 'Intelligent Fire & Human Detection System',
    tagline: 'Real-time safety & monitoring pipeline for images and video streams',
    category: 'ai-cv',
    categoryLabel: 'AI & Computer Vision',
    year: '2026',
    featured: true,
    repoUrl: 'https://github.com/NasirHussain03/fire-human-detection-system',
    liveUrl: 'https://fire-human-detection-system.vercel.app',
    stack: ['Python', 'PyTorch', 'YOLOv8', 'FastAPI', 'Flask', 'Computer Vision'],
    relevantRoles: ['all', 'ai-llm', 'full-stack'],
    summary:
      'Real-time safety and hazard detection system using YOLOv8 and PyTorch to identify fire and human presence simultaneously in images and video streams.',
    architectureHighlights: [
      'Dual-class YOLOv8 & PyTorch inference pipeline tuned to detect both fire regions and humans in high-risk frames.',
      'Python FastAPI/Flask media processing backend handling asynchronous image/video uploads and structured detection payloads.',
      'Annotated media rendering returning bounding boxes and per-detection confidence scores to the web client.',
    ],
    engineeringDecisions: [
      'Decoupled inference execution from web routing so model weights stay warm in memory across requests.',
      'Standardized confidence thresholds and structured JSON metadata so downstream alert workflows can consume outputs directly.',
    ],
    metrics: [
      { label: 'Core Model', value: 'YOLOv8 + PyTorch' },
      { label: 'Input Modes', value: 'Image & Video' },
      { label: 'Output Format', value: 'Annotated + Scores' },
    ],
    diagramType: 'fire-detection',
  },
  {
    id: 'taskpilot',
    title: 'TaskPilot — Project Management Platform',
    tagline: 'Full-stack team workflow SaaS with JWT authentication & RBAC',
    category: 'full-stack',
    categoryLabel: 'Full-Stack Systems',
    year: '2026',
    featured: true,
    repoUrl: 'https://github.com/NasirHussain03/TaskPilot---Project-Management-App',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Railway'],
    relevantRoles: ['all', 'full-stack'],
    summary:
      'Full-stack team project management SaaS featuring sprint organization, task assignment, and secure role-based access control (RBAC) via JWT.',
    architectureHighlights: [
      'Secure REST API built on Node.js and Express with stateless JWT authentication and route-level RBAC guards.',
      'Clear Admin vs. Member permission boundaries separating workspace administration from contributor task execution.',
      'Unified monorepo architecture deploying both frontend client and backend API seamlessly to Railway cloud.',
    ],
    engineeringDecisions: [
      'Enforced role verification strictly in server middleware rather than client UI checks to eliminate privilege escalation vectors.',
      'Structured MongoDB schemas for projects, members, and task states to keep dashboard queries predictable and fast.',
    ],
    metrics: [
      { label: 'Access Model', value: 'JWT + RBAC' },
      { label: 'Architecture', value: 'Cloud Monorepo' },
      { label: 'Deployment', value: 'Railway' },
    ],
    diagramType: 'taskpilot',
  },
  {
    id: 'stockflow',
    title: 'StockFlow — Smart Inventory Management',
    tagline: 'Account-scoped product, customer, and order management platform',
    category: 'full-stack',
    categoryLabel: 'Full-Stack Systems',
    year: '2026',
    featured: false,
    repoUrl: 'https://github.com/NasirHussain03/Stockflow-smart-inventory-management-system',
    stack: ['JavaScript', 'React', 'Node.js', 'REST API', 'Multi-Tenant Scoping'],
    relevantRoles: ['all', 'full-stack'],
    summary:
      'Smart inventory management platform designed to track stock levels, handle customer directories, and process orders with private account scoping.',
    architectureHighlights: [
      'Unified product catalog, customer directory, and order processing pipeline with strict account-level data isolation.',
      'Real-time inventory stock reconciliation on order creation to prevent overselling and stale counts.',
    ],
    engineeringDecisions: [
      'Scoped all database queries by authenticated account context to guarantee strict tenant data privacy.',
    ],
    metrics: [
      { label: 'Core Modules', value: 'Products · Orders' },
      { label: 'Data Privacy', value: 'Account-Scoped' },
    ],
    diagramType: 'stockflow',
  },
  {
    id: 'omnidownloader',
    title: 'OmniDownloader Engine',
    tagline: 'Universal media extraction & stream processing platform',
    category: 'automation',
    categoryLabel: 'Automation & Tools',
    year: '2026',
    featured: false,
    repoUrl: 'https://github.com/NasirHussain03/omnidownloader',
    liveUrl: 'https://omnidownloader-0wsx.onrender.com/',
    stack: ['Python', 'FastAPI', 'Asyncio', 'httpx', 'yt-dlp', 'Docker', 'Render'],
    relevantRoles: ['all', 'full-stack', 'ai-llm'],
    summary:
      'Modular high-throughput media retrieval engine supporting concurrent download streams, status reporting, and extensible format extractors.',
    architectureHighlights: [
      'Asynchronous extraction pipeline supporting YouTube, Instagram, Facebook, and TikTok.',
      'Stream resolution with automatic format fallback and concurrent request handling, cutting extraction time by 85%.',
      'Dockerized deployment on Render with Cloudflare integration, caching, and health monitoring.',
    ],
    engineeringDecisions: [
      'Isolated transport retries and media parsing into composable modules for easy extension across new sources.',
    ],
    metrics: [
      { label: 'Extraction Speed', value: '85% Faster' },
      { label: 'Platforms', value: 'YT · IG · FB · TikTok' },
      { label: 'Infrastructure', value: 'Render + Cloudflare' },
    ],
    diagramType: 'omnidownloader',
  },
  {
    id: 'genai-chatbot',
    title: 'GenAI Conversational Assistant',
    tagline: 'Extensible Python generative AI assistant with structured prompting',
    category: 'ai-cv',
    categoryLabel: 'AI & Computer Vision',
    year: '2025',
    featured: false,
    repoUrl: 'https://github.com/NasirHussain03/GenAI-ChatBot',
    stack: ['Python', 'Generative AI API', 'Prompt Engineering', 'Web UI'],
    relevantRoles: ['all', 'ai-llm', 'annotation'],
    summary:
      'Context-aware conversational web assistant powered by Python and GenAI APIs, engineered with structured system prompts for accurate interactions.',
    architectureHighlights: [
      'Structured prompt template layer separating system instructions, conversation history, and user queries.',
      'Lightweight web interface designed for low-friction testing and clean integration into larger apps.',
    ],
    engineeringDecisions: [
      'Designed modular API wrappers so underlying foundation models and safety constraints can be swapped cleanly.',
    ],
    metrics: [
      { label: 'Runtime', value: 'Python Backend' },
      { label: 'Focus', value: 'Prompt Control' },
    ],
    diagramType: 'genai-chat',
  },
  {
    id: 'mern-taskmanager',
    title: 'MERN Team Task Manager',
    tagline: 'Responsive collaborative task tracker with live deployment & themes',
    category: 'full-stack',
    categoryLabel: 'Full-Stack Systems',
    year: '2026',
    featured: false,
    repoUrl: 'https://github.com/NasirHussain03/TaskManager',
    liveUrl: 'https://task-manager-rho-sepia.vercel.app',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'RBAC'],
    relevantRoles: ['all', 'full-stack'],
    summary:
      'Collaborative MERN-stack task manager featuring real-time state tracking, team assignment workflows, role-based access control, and dark theme support.',
    architectureHighlights: [
      'Full CRUD REST backend paired with reactive React state management and live Vercel preview deployment.',
      'Responsive dashboard layout engineered for both desktop planners and mobile updates.',
    ],
    engineeringDecisions: [
      'Separated task filtering and status transitions into deterministic client utilities for instant UI feedback.',
    ],
    metrics: [
      { label: 'Stack', value: 'MERN + RBAC' },
      { label: 'Live Host', value: 'Vercel' },
    ],
    diagramType: 'taskmanager',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ethara-ai',
    role: 'LLM Post Training Expert',
    company: 'Ethara AI',
    location: 'Full-time',
    period: 'Aug 2026 – Present',
    engagement: 'Full-time Employee · LLM Evaluation & SFT',
    relevantRoles: ['all', 'ai-llm', 'annotation'],
    summary:
      'Operating benchmark evaluation and Supervised Fine-Tuning (SFT) pipelines across multiple large language models to systematically uncover and remediate reasoning weaknesses.',
    highlights: [
      'Work with a structured framework supporting LLM training and evaluation across multiple standardized benchmarks.',
      'Execute systematic evaluation workflows across multiple language models using benchmark tasks to measure performance.',
      'Generate high-signal, task-based training examples derived from benchmark specifications to strengthen training corpora.',
      'Perform and support Supervised Fine-Tuning (SFT) workflows across multiple foundation models.',
      'Audit task outputs and benchmark evaluation results to pinpoint model weaknesses and guide subsequent training iterations.',
    ],
    focusAreas: ['Supervised Fine-Tuning (SFT)', 'LLM Benchmarks', 'Error Analysis'],
  },
  {
    id: 'handshake-ai',
    role: 'AI Trainer',
    company: 'Handshake AI',
    location: 'Remote, Contract (Project Seal – India)',
    period: 'Aug 2026 – Present',
    engagement: 'Reasoning & Golden Trajectories',
    relevantRoles: ['all', 'ai-llm', 'annotation'],
    summary:
      'Engineering adversarial multi-hop reasoning datasets and multi-source verified golden trajectories to stress-test frontier LLM reliability under strict structural constraints.',
    highlights: [
      'Designed and optimized complex, multi-hop prompt datasets to rigorously test LLM reasoning capabilities and surface behavioral failure modes under strict structural constraints.',
      'Established standardized "golden trajectories" and verified reference responses using multi-source verification to benchmark model accuracy and reliability.',
    ],
    focusAreas: ['Multi-Hop Prompt Design', 'Golden Trajectories', 'Multi-Source Verification'],
  },
  {
    id: 'ikram-solutions',
    role: 'AI Intern',
    company: 'Ikram Solutions',
    location: 'New Delhi, India',
    period: 'July 2025 – August 2025',
    engagement: 'Dataset Curation & Safety Auditing',
    relevantRoles: ['all', 'annotation', 'ai-llm'],
    summary:
      'Curated and annotated reasoning datasets while auditing AI outputs for hallucinations, bias, policy compliance, and edge-case reliability.',
    highlights: [
      'Curated and annotated high-quality prompt-completion datasets to optimize logical reasoning and factual accuracy for Large Language Models.',
      'Evaluated AI-generated outputs against strict quality rubrics, identifying factual errors, bias, and edge cases to minimize hallucinations.',
      'Tested and audited model responses for safety, helpfulness, and policy compliance.',
      'Applied analytical workflows to streamline dataset preparation and output verification pipelines.',
    ],
    focusAreas: ['Data Annotation', 'Hallucination Reduction', 'Safety & Policy Audits'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-llm',
    title: 'AI, LLMs & Evaluation',
    relevantRoles: ['all', 'ai-llm', 'annotation'],
    items: [
      'OpenAI GPT & Claude APIs',
      'Gemini API',
      'RAG & FAISS Vector Search',
      'Multi-Agent Systems',
      'Model Context Protocol (MCP)',
      'PyTorch',
      'YOLOv8',
      'LLM Post-Training (SFT)',
      'Benchmark Evaluation',
      'Golden Trajectories',
      'Prompt Engineering',
      'Data Annotation & QA',
      'Hallucination Auditing',
      'n8n AI Automation',
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    relevantRoles: ['all', 'ai-llm', 'full-stack', 'annotation'],
    items: ['Python', 'TypeScript', 'JavaScript (ES2022+)', 'Java', 'SQL'],
  },
  {
    id: 'full-stack',
    title: 'Web & API Development',
    relevantRoles: ['all', 'full-stack'],
    items: [
      'React.js',
      'Node.js',
      'Express.js',
      'FastAPI',
      'REST APIs',
      'JWT Authentication',
      'Role-Based Access Control',
      'Tailwind CSS',
      'Bootstrap',
      'HTML5 & CSS3',
    ],
  },
  {
    id: 'cloud-db',
    title: 'Databases, DevOps & Tools',
    relevantRoles: ['all', 'full-stack', 'ai-llm'],
    items: [
      'MongoDB',
      'SQL',
      'Docker',
      'GitHub Actions (CI/CD)',
      'Git & GitHub',
      'Postman',
      'VS Code',
      'AntiGravity',
      'pytest & mypy',
      'uv & Ruff',
    ],
  },
  {
    id: 'cs-core',
    title: 'Computer Science Foundations',
    relevantRoles: ['all', 'full-stack', 'ai-llm'],
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Operating Systems',
      'Relational Database Systems',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'oracle-genai-pro',
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer: 'Oracle University',
    date: 'Oct 28, 2025',
    domain: 'Generative AI · Valid through Oct 2027',
    category: 'ai-cloud',
    credentialId: '103009583OCI25GAIOCP',
    highlight: 'Oracle Certified Professional',
    assetUrl: '/assets/aistudio/Generative_AI_by_Oracle_eCertificate_8b8b3874.pdf',
    previewImageUrl: '/assets/cert-previews/oracle-genai-pro.jpg',
    assetType: 'pdf',
  },
  {
    id: 'oracle-ai-agent-studio',
    title: 'Oracle Fusion AI Agent Studio Certified Foundations Associate (Rel 1)',
    issuer: 'Oracle University',
    date: 'Oct 29, 2025',
    domain: 'Enterprise AI Agents & Orchestration',
    category: 'ai-cloud',
    credentialId: '103009583OFAASOFA',
    highlight: 'Oracle Certified Foundations Associate',
    assetUrl: '/assets/aistudio/Oracle_Fusion_AI_Agent_Studio__eCertificate_cbd25b42.pdf',
    previewImageUrl: '/assets/cert-previews/oracle-ai-agent-studio.jpg',
    assetType: 'pdf',
  },
  {
    id: 'oracle-ai-foundations',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle University',
    date: 'Oct 29, 2025',
    domain: 'AI & Machine Learning Foundations',
    category: 'ai-cloud',
    credentialId: '103009583OCI25AICFA',
    highlight: 'Oracle Certified Foundations Associate',
    assetUrl: '/assets/aistudio/Oracle_Foundation_Associate_eCertificate_63877b1a.pdf',
    previewImageUrl: '/assets/cert-previews/oracle-ai-foundations.jpg',
    assetType: 'pdf',
  },
  {
    id: 'aws-cloud-architecting',
    title: 'AWS Academy Graduate — Cloud Architecting',
    issuer: 'AWS Academy',
    date: 'Nov 19, 2025',
    domain: 'Cloud Architecture & Infrastructure',
    category: 'ai-cloud',
    highlight: '60 Hours Training Badge',
    assetUrl:
      '/assets/aistudio/AWS_Academy_Graduate___Cloud_Architecting___Training_Badge_Badge20251119-32-d4pcys_896d36db.pdf',
    previewImageUrl: '/assets/cert-previews/aws-cloud-architecting.jpg',
    assetType: 'pdf',
    verifyUrl: 'https://www.credly.com/go/LSM0bVnx',
  },
  {
    id: 'eca-australia-nextjs',
    title: 'Microproject: Generative UI for Full-Stack Next.js Applications',
    issuer: 'Education Centre of Australia & AusBiz Consulting',
    date: 'Feb 20, 2025',
    domain: 'Full-Stack Generative UI · International Bootcamp',
    category: 'software-ai',
    credentialId: '4c12ce6f-4c42-441f-a30e-1c76096451c0',
    highlight: 'Employability Advantage Industry Project',
    assetUrl: '/assets/aistudio/Australia_workshop_ab25b13f.pdf',
    previewImageUrl: '/assets/cert-previews/eca-australia-nextjs.jpg',
    assetType: 'pdf',
  },
  {
    id: 'n8n-ai-agents',
    title: 'AI Agents using n8n',
    issuer: 'LetsUpgrade · NSDC · GDG MAD',
    date: 'Sept 20, 2025',
    domain: 'Autonomous Workflow & Agent Automation',
    category: 'software-ai',
    credentialId: 'LUEAIASEPT12592',
    highlight: '3-Day Hands-On Bootcamp',
    assetUrl:
      '/assets/aistudio/AI_Agents_using_n8n__LetsUpgrade__LUEAIASEPT12592_91166c41.pdf',
    previewImageUrl: '/assets/cert-previews/n8n-ai-agents.jpg',
    assetType: 'pdf',
  },
  {
    id: 'prompt-engineering-lu',
    title: 'Prompt Engineering Bootcamp',
    issuer: 'LetsUpgrade · NSDC · GDG MAD',
    date: 'Sept 18, 2025',
    domain: 'LLM Prompting & Reasoning Design',
    category: 'software-ai',
    credentialId: 'LUEPESEPT125501',
    highlight: '2-Day Intensive Bootcamp',
    assetUrl:
      '/assets/aistudio/Prompt_Engineering__LetsUpgrade__LUEPESEPT125501_3a40beed.pdf',
    previewImageUrl: '/assets/cert-previews/prompt-engineering-lu.jpg',
    assetType: 'pdf',
  },
  {
    id: 'gfg-javascript',
    title: 'JavaScript Full Course Online with Certification',
    issuer: 'GeeksforGeeks',
    date: '2025',
    domain: 'Frontend & Full-Stack JavaScript',
    category: 'software-ai',
    highlight: '8-Week Course Completion',
    assetUrl: '/assets/aistudio/JavaScript_GFG_5d25d376.jpg',
    previewImageUrl: '/assets/aistudio/JavaScript_GFG_5d25d376.jpg',
    assetType: 'image',
    verifyUrl:
      'https://media.geeksforgeeks.org/courses/certificates/1aaef21653ecdf4ad65a0c24e4771152.pdf',
  },
  {
    id: 'sql-bootcamp-lu',
    title: 'SQL Bootcamp',
    issuer: 'LetsUpgrade · NSDC · GDG MAD',
    date: 'Sept 20, 2025',
    domain: 'Relational Databases & Querying',
    category: 'software-ai',
    credentialId: 'LUESQLSEPT125259',
    highlight: '3-Day Intensive Bootcamp',
    assetUrl: '/assets/aistudio/SQL__LetsUpgrade__LUESQLSEPT125259_8ea6a75e.pdf',
    previewImageUrl: '/assets/cert-previews/sql-bootcamp-lu.jpg',
    assetType: 'pdf',
  },
  {
    id: 'knowledge-is-strength-merit',
    title: 'Certificate of Merit — "Knowledge is Strength" National Scholarship Test',
    issuer: 'Aaryajanani Trust · Sponsored by ValueLabs',
    date: 'Aug 3, 2025',
    domain: 'National Academic Merit',
    category: 'honors',
    highlight: 'Rank 189 / 16,212 Contestants (Top 1.2%)',
    assetUrl:
      '/assets/aistudio/Certificates_-_Final-189_Knowledge_is_Strength_c27a47ec.jpg',
    previewImageUrl:
      '/assets/aistudio/Certificates_-_Final-189_Knowledge_is_Strength_c27a47ec.jpg',
    assetType: 'image',
  },
  {
    id: 'gfg-digital-marketing',
    title: 'Digital Marketing — 10-Week Course Completion',
    issuer: 'GeeksforGeeks',
    date: '2025',
    domain: 'Growth, Analytics & Digital Strategy',
    category: 'honors',
    highlight: '10-Week Course Completion',
    assetUrl:
      '/assets/aistudio/Digital_Marketing___GFG___8922825587da3d42c854f39bda7130c0_1d146e39.pdf',
    previewImageUrl: '/assets/cert-previews/gfg-digital-marketing.jpg',
    assetType: 'pdf',
    verifyUrl:
      'https://media.geeksforgeeks.org/courses/certificates/8922825587da3d42c854f39bda7130c0.pdf',
  },
];

export const HERO_PILLARS = [
  {
    id: 'llm-eval',
    tabLabel: 'LLM Post-Training',
    title: 'Benchmark & Golden Trajectory Pipeline',
    organization: 'Ethara AI · Handshake AI',
    summary:
      'Systematic evaluation and Supervised Fine-Tuning workflows converting multi-hop benchmark failures into verified training trajectories.',
    stages: [
      { step: '01', name: 'Multi-Hop Prompt Spec', detail: 'Strict structural constraints & edge-case traps' },
      { step: '02', name: 'Cross-Model Eval', detail: 'Benchmark scoring across candidate LLMs' },
      { step: '03', name: 'Golden Trajectory QA', detail: 'Multi-source verified reference reasoning' },
      { step: '04', name: 'SFT Iteration', detail: 'Targeted fine-tuning on identified failure modes' },
    ],
    footnote: 'Active roles since Aug 2026 · Built on Ikram Solutions QA foundation',
  },
  {
    id: 'vision-safety',
    tabLabel: 'YOLOv8 Vision',
    title: 'Real-Time Fire & Human Detection Pipeline',
    organization: 'PyTorch · FastAPI · YOLOv8',
    summary:
      'End-to-end computer vision monitoring service detecting simultaneous fire and human presence across image and video uploads.',
    stages: [
      { step: '01', name: 'Media Ingestion', detail: 'Image & video upload via FastAPI / Flask endpoint' },
      { step: '02', name: 'YOLOv8 Inference', detail: 'PyTorch dual-class fire + human object detection' },
      { step: '03', name: 'Confidence Scoring', detail: 'Per-box probability thresholds & frame tagging' },
      { step: '04', name: 'Annotated Delivery', detail: 'Rendered safety visual returned to live web UI' },
    ],
    footnote: 'Live demo on Vercel · Source on GitHub',
    projectId: 'fire-human-detection',
  },
  {
    id: 'fullstack-rbac',
    tabLabel: 'Full-Stack RBAC',
    title: 'TaskPilot Monorepo & Security Architecture',
    organization: 'React · Node.js · MongoDB · Railway',
    summary:
      'Team workflow platform built with stateless JWT authentication, Admin vs. Member access policies, and unified cloud monorepo deployment.',
    stages: [
      { step: '01', name: 'React Client', detail: 'Role-aware workspace views & sprint boards' },
      { step: '02', name: 'JWT Auth Layer', detail: 'Signed bearer verification on protected endpoints' },
      { step: '03', name: 'RBAC Policy Gate', detail: 'Strict Admin vs. Member route authorization' },
      { step: '04', name: 'MongoDB & Railway', detail: 'Persistent document store in cloud monorepo' },
    ],
    footnote: 'Production architecture · Source on GitHub',
    projectId: 'taskpilot',
  },
];
