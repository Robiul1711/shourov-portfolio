// Starting content, taken from the CV. After the first run everything is edited in the admin.
const ordered = (list) => list.map((item, order) => ({ ...item, order }))

export const settings = {
  name: 'Md Mominul Islam',
  logoText: 'shourav',
  role: 'Full-Stack Developer | Python, JavaScript & AI Engineer',
  headlines: ['AI, LLM & agentic systems', 'Django & FastAPI backends', 'React front ends'],
  intro:
    "I'm Md Mominul Islam, a Full-Stack Developer with 2+ years of experience building scalable applications, intelligent AI systems, and modern digital products. I specialize in Python, Django, React, and AI-powered automation, transforming complex business requirements into reliable production-ready solutions.",
  aboutTitle: 'From requirements to production',
  about:
    'Full-Stack Developer (Python, JavaScript/React) with 2+ years of experience designing, building and deploying end-to-end systems: data modeling, API design, responsive UI/UX, CI/CD, cloud hosting and monitoring.\n\nI build LLM integrations and agentic workflows (OpenAI function calling, Anthropic, LangChain, RAG) that automate approvals, scheduled jobs, notifications and bulk data imports. I have shipped 8+ production products, including a live iOS app and a React + Django marketplace.',
  stats: [
    { value: '2+', label: 'Years of experience' },
    { value: '8+', label: 'Production products' },
    { value: '50%', label: 'Query time cut at Betopia' },
    { value: '3', label: 'Junior developers mentored' },
  ],
  email: 'mdmominulshourav@gmail.com',
  phone: '+880 1717 608397',
  location: 'Dhaka, Bangladesh',
  github: 'https://github.com/shourav98',
  linkedin: 'https://linkedin.com/in/mominul98',
  accentColor: '#00e5ff',
  metaTitle: 'Md Mominul Islam | Full-Stack Developer, AI & Agentic Systems',
  metaDescription:
    'Full-Stack Developer in Dhaka working with Python, Django, FastAPI and React, building LLM integrations and agentic workflows.',
}

export const projects = ordered([
  {
    title: 'Ronpoin',
    slug: 'ronpoin',
    summary: 'A bilingual (FR/EN) vehicle marketplace and dealer platform.',
    role: 'Full-Stack',
    category: 'Marketplace',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Django', 'DRF', 'PostgreSQL', 'Redis', 'Celery', 'Channels', 'Stripe', 'Docker'],
    liveUrl: 'https://ronpoin.fr',
    featured: true,
    highlights: [
      'Led the React front end (200+ components): listing search, vehicle comparison, dealer dashboard with analytics, multi-step ad wizard, bulk import and chat inbox, using TanStack Query, JWT and Google OAuth.',
      'Architected a modular API with 16 Django apps, 79+ models and 150+ documented endpoints (OpenAPI/Swagger), JWT/OTP auth, multi-filter search and composite DB indexes.',
      'Created a rule-based ad-moderation engine (0–100 score; auto-approve / review / reject) that flags scam keywords, off-platform contacts, price outliers and duplicates, with admin-tunable thresholds.',
      'Developed bulk stock import (CSV, Excel) with a 4-stage field-mapping engine, Celery jobs and live WebSocket progress.',
      'Shipped real-time chat (Channels + Redis), saved-search alerts, scheduled jobs (Celery Beat) and Stripe subscriptions with VAT-aware invoices; fully Dockerized.',
    ],
  },
  {
    title: 'AndiOS',
    slug: 'andios',
    summary: 'AI real-estate lead management SaaS for agencies in Dubai.',
    role: 'Backend',
    category: 'AI SaaS',
    technologies: ['FastAPI', 'Supabase (PostgreSQL)', 'OpenAI GPT-4o', 'Stripe', 'WhatsApp Cloud API', 'Twilio', 'Vapi', 'Google Calendar API'],
    liveUrl: 'https://andios.ae',
    featured: true,
    highlights: [
      'Built a multi-tenant FastAPI backend with 20+ routers and 150+ endpoints, JWT auth, role-based access, per-agency data isolation, Postgres RLS policies and 15 versioned SQL migrations.',
      'Developed a GPT-4o WhatsApp agent that qualifies and scores leads, checks calendar availability, books viewings via tool calls and hands over to a human agent when needed.',
      'Ingested leads from Property Finder via HMAC-verified webhooks with de-duplication; built a provider-agnostic messaging layer (WhatsApp Cloud API, Twilio) and Vapi voice calling.',
      'Secured tokens with Fernet/MultiFernet key rotation, added idempotent webhooks, a message queue, Stripe billing (3 tiers), APScheduler jobs and 300+ pytest tests.',
    ],
  },
  {
    title: 'Breya',
    slug: 'breya',
    summary: 'AI voice assistant and wellness planner that turns speech into actions.',
    role: 'Backend + AI Agent',
    category: 'AI Assistant',
    technologies: ['Django', 'DRF', 'OpenAI GPT-4o', 'Stripe', 'Google Calendar API', 'PostgreSQL'],
    repoUrl: 'https://github.com/shourav98/breya',
    highlights: [
      'Engineered a tool-calling GPT-4o agent that turns chat and voice commands into multi-step actions (schedule events, set reminders, update grocery lists, log meals) and composes the final reply after running backend functions.',
      'Built a voice-command parser with Google Calendar sync (OAuth2, token refresh, recurrence rules), a REST API with JWT/OTP auth and Stripe freemium billing (7-day trial, webhooks).',
    ],
  },
  {
    title: 'DiasporaBuild',
    slug: 'diasporabuild',
    summary: 'Construction management and remote tracking SaaS.',
    role: 'Backend',
    category: 'SaaS',
    technologies: ['Django', 'DRF', 'Channels', 'Celery', 'PostgreSQL', 'Redis', 'AWS S3', 'Stripe', 'LangChain', 'OpenAI', 'Pinecone'],
    liveUrl: 'https://diasporabuild.com',
    highlights: [
      'Led backend design of a multi-role platform (clients, contractors, inspectors, suppliers, designers) with milestone tracking, Stripe escrow-style payments released on approval, geolocated proof on AWS S3 and an audit trail.',
      'Launched a LangChain + OpenAI + Pinecone document chatbot for semantic search across 100+ documents with sub-2s responses; added real-time messaging and verified-professional onboarding.',
    ],
  },
  {
    title: 'Journey Jotter AI',
    slug: 'journey-jotter-ai',
    summary: 'AI travel journal for iOS, live on the App Store.',
    role: 'Backend',
    category: 'Mobile App',
    technologies: ['Django', 'DRF', 'PostgreSQL', 'OpenAI', 'Anthropic', 'mem0', 'Qdrant', 'Langfuse', 'Firebase', 'RevenueCat'],
    highlights: [
      'Owned the backend of a live App Store app that turns chat prompts, voice notes and photos into journal entries; integrated OpenAI and Anthropic with mem0 memory and Qdrant vector search (Langfuse observability).',
      'Added JWT auth, RBAC, social login, Firebase push notifications, RevenueCat subscriptions and GDPR-compliant account deletion.',
    ],
  },
  {
    title: 'JOLO',
    slug: 'jolo',
    summary: 'Social and creator platform, currently in development.',
    role: 'Backend',
    category: 'Social Platform',
    technologies: ['Django 5.2', 'DRF', 'Django Channels', 'Redis', 'JWT', 'Stripe', 'Cloudinary', 'drf-spectacular'],
    repoUrl: 'https://github.com/shourav98/jolo',
    highlights: [
      'Architecting a modular social backend of 7 Django apps (account, feed, messaging, monetization, moderation, notification, CMS) with JWT auth, OTP password recovery and public/private profiles.',
      'Built feed posts, likes, comments, stories, follow/block/mute controls, post reporting and activity-scored friend suggestions; real-time one-to-one chat with reactions, translation and online status via Django Channels + Redis.',
      'Implemented creator monetization with Stripe (checkout, webhooks, payout accounts, paid post unlock), moderation hooks with violation logs, and OpenAPI/Swagger docs.',
    ],
  },
])

const skillGroups = {
  'Backend Engineering': ['Python', 'Django', 'Django REST Framework', 'FastAPI', 'Flask', 'Celery', 'Django Channels', 'REST API Design', 'WebSockets', 'JWT', 'OAuth2'],
  'Frontend Development': ['JavaScript (ES6+)', 'React', 'Vite', 'Tailwind CSS', 'TanStack Query', 'React Router', 'Axios', 'Recharts', 'Ant Design', 'Responsive UI', 'HTML5', 'CSS3'],
  'AI & Agentic Systems': ['OpenAI (GPT-4o, function calling)', 'Anthropic', 'LangChain', 'RAG', 'Prompt Engineering', 'Agent Workflows', 'Pinecone', 'Qdrant', 'Langfuse'],
  'Database Engineering': ['PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch', 'SQL'],
  'DevOps & Cloud': ['Docker', 'Docker Compose', 'AWS (EC2, S3, Lambda)', 'Git', 'GitHub Actions', 'CI/CD', 'Nginx', 'Deployment & Monitoring'],
  Integrations: ['Stripe', 'RevenueCat', 'Firebase', 'Google OAuth2', 'Google Calendar API', 'WhatsApp Cloud API', 'Twilio', 'OpenAPI/Swagger'],
}
export const skills = ordered(
  Object.entries(skillGroups).flatMap(([category, names]) => names.map((name) => ({ name, category }))),
)

export const services = ordered([
  { title: 'LLM & agentic workflows', description: 'Tool-calling agents, RAG and chatbots with OpenAI, Anthropic and LangChain.', icon: 'workflow' },
  { title: 'Backend & API design', description: 'Django and FastAPI services with documented REST endpoints, auth and real-time messaging.', icon: 'server' },
  { title: 'React front ends', description: 'Responsive interfaces with React, Vite, Tailwind CSS and TanStack Query.', icon: 'layout' },
  { title: 'Deployment & DevOps', description: 'Docker, CI/CD with GitHub Actions, Nginx and AWS hosting.', icon: 'cloud' },
])

export const experiences = ordered([
  {
    type: 'work',
    title: 'Backend Developer (Python/Django)',
    organization: 'Betopia (Softvence)',
    location: 'Mohakhali, Dhaka',
    period: 'Jan 2025 – Present',
    current: true,
    highlights: [
      'Designed 8+ PostgreSQL schemas and deployed Elasticsearch across 10,000+ records, cutting query times by 50% and improving API performance by 30%.',
      'Engineered WebSocket messaging with Django Channels/Redis (300+ concurrent connections) and an OpenAI GPT chatbot that reduced support workload by 40%.',
      'Integrated Stripe (subscriptions, refunds, webhooks) across 3+ production applications.',
      'Drove the Docker CI/CD rollout, cutting deployment time from 2 hours to under 20 minutes and PR review cycles by 25%; mentored 3 junior developers.',
    ],
  },
  {
    type: 'work',
    title: 'Junior Python Developer',
    organization: 'BDTASK',
    location: 'Dhaka, Bangladesh',
    period: 'Nov 2023 – Feb 2024',
    highlights: ['Built product and order management APIs for a multivendor platform; optimized Django ORM queries, improving performance by 35%.'],
  },
  {
    type: 'education',
    title: 'B.Sc. in Computer Science & Engineering',
    organization: 'Primeasia University',
    location: 'Banani, Dhaka',
    period: '2018 – 2023',
    description: 'CGPA: 3.09/4.00',
  },
  { type: 'certification', title: 'Full Stack Web Development with Python, Django & React', organization: 'Ostad' },
  { type: 'certification', title: 'Python Programming for Data Science', organization: 'Udemy' },
])
