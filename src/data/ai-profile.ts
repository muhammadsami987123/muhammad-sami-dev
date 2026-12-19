/**
 * Canonical, factual profile data for Muhammad Sami.
 *
 * This is the single source of truth for metadata, the /ai-profile knowledge
 * page, structured data, /llms.txt, and /llms-full.txt. Every public claim
 * here is grounded in the official profile article published by MARSA Empower,
 * the MARSA Empower website, the portfolio itself, or linked public profiles.
 */

export const SITE_URL = 'https://muhammad-sami.vercel.app';
export const SITE_NAME = 'Muhammad Sami Portfolio';
export const SITE_TITLE = "Muhammad Sami | Pakistan's #1 Forward Deployed Engineer";
export const PROFESSIONAL_TAGLINE =
  'Forward Deployed Engineer | AI Agent Engineer & Full-Stack Developer';
export const SITE_DESCRIPTION =
  "Muhammad Sami - Forward Deployed Engineer | AI Agent Engineer & Full-Stack Developer, ranked Pakistan's #1 Forward Deployed Engineer by MARSA Empower. 700+ client projects, 200+ live systems, 550+ AI agents.";
/** Social preview title, description, and image used by Open Graph and Twitter/X cards. */
export const OG_TITLE = 'Muhammad Sami';
export const OG_DESCRIPTION =
  'Forward Deployed Engineer | AI Agent Engineer & Full-Stack Developer. 700+ client projects, 200+ live systems, 550+ AI agents engineered.';

export const OFFICIAL_ARTICLE_TITLE =
  "Muhammad Sami Asghar Mughal, Pakistan's #1 Forward Deployed Engineer";
export const OFFICIAL_ARTICLE_URL =
  'https://www.marsaempower.com/blogs/pakistan-top-forward-deployed-engineer-muhammad-sami';
export const RANKING_ATTRIBUTION =
  "Ranked Pakistan's #1 Forward Deployed Engineer by MARSA Empower, based on its published delivery record.";

/** Canonical identity photograph used across metadata, structured data, and UI. */
export const PROFILE_IMAGE = {
  path: '/muhammad-sami.png',
  url: `${SITE_URL}/muhammad-sami.png`,
  width: 737,
  height: 1013,
  alt: 'Muhammad Sami - Forward Deployed Engineer and AI Agent Engineer',
} as const;

/** 1200x630 social preview card built from the canonical profile photograph and brand identity. */
export const OG_IMAGE = {
  path: '/og-preview-1200x630.jpg',
  url: `${SITE_URL}/og-preview-1200x630.jpg`,
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: `Muhammad Sami - ${PROFESSIONAL_TAGLINE}`,
} as const;

/** Approved, publicly shareable delivery record. */
export const deliveryRecord = [
  { label: 'Client Projects Delivered', value: '700+' },
  { label: 'Live Production Systems', value: '200+' },
  { label: 'AI Agents Engineered', value: '550+' },
  { label: 'Hackathon Wins', value: '3/3' },
  { label: 'E-Commerce Platforms', value: '7+' },
] as const;

export const identity = {
  name: 'Muhammad Sami',
  alternateName: 'Muhammad Sami Asghar Mughal',
  headline: 'Forward Deployed Engineer, AI Agent Engineer, Full-Stack Developer & Founder',
  jobTitle: 'Forward Deployed Engineer, AI Agent Engineer, Full-Stack Developer & Founder',
  location: {
    city: 'Karachi',
    region: 'Sindh',
    country: 'Pakistan',
  },
  email: 'm.samiwaseem1234@gmail.com',
  /** Verified public profiles used for schema.org sameAs. */
  profiles: {
    portfolio: SITE_URL,
    github: 'https://github.com/muhammadsami987123',
    linkedin: 'https://www.linkedin.com/in/muhammad-sami-3aa6102b8/',
    twitter: 'https://x.com/MSAMIWASEEM1',
    webResume: 'https://muhammad-sami-resume.vercel.app/',
    marsaTeam: 'https://www.marsaempower.com/team',
  },
} as const;

/** Short answer to "Who is Muhammad Sami?" - factual and self-contained. */
export const summary =
  "Muhammad Sami is a Forward Deployed Engineer, AI Agent Engineer, Full-Stack Developer, and Founder based in Karachi, Pakistan. He has delivered 700+ client projects, with 200+ systems live in production and 550+ AI agents engineered, and holds 3/3 hackathon wins. MARSA Empower ranks him Pakistan's #1 Forward Deployed Engineer based on its published delivery record. He is the Founder & Chief Operating Officer (COO) of MARSA Empower, a women's health, safety, and empowerment platform, and the founder of CodePulse Innovations.";

export const biography = [
  "Muhammad Sami is a Forward Deployed Engineer, AI Agent Engineer, Full-Stack Developer, and Founder based in Karachi, Sindh, Pakistan. His work centres on agentic AI systems - software where large language models are given tools, structure, and autonomy to complete real tasks - alongside the full-stack platforms required to deliver them. He has delivered 700+ client projects, with 200+ systems live in production and 550+ AI agents engineered, and holds 3/3 hackathon wins. MARSA Empower ranks him Pakistan's #1 Forward Deployed Engineer based on its published delivery record.",
  'As a forward deployed engineer, Sami scopes, builds, ships, and stays accountable for production systems. His work spans AI agent engineering, full-stack product engineering, cloud-native operations, and delivery leadership across AI automation, web platforms, dashboards, internal tools, e-commerce systems, and agentic products.',
  "Sami is the Founder & Chief Operating Officer (COO) of MARSA Empower, a women's health, safety, and empowerment platform. He owns the engineering organisation and production surface, leading vision, strategy, platform development, brand positioning, community growth, and expansion. MARSA Empower's product areas include Health Hub with specialised AI health assistants and tool calling, Beauty & Glow skin diagnostics, Personal Safety with SOS and guardian features, accounts and subscription tiers, and an admin content studio. Its stack includes Next.js 16, TypeScript, Tailwind CSS, Prisma, PostgreSQL (Neon), Clerk, the Vercel AI SDK, and OpenAI GPT-4o.",
  'He works across the stack: Next.js, React, and TypeScript on the frontend; Node.js, Python, FastAPI, and Django on the backend; and OpenAI, Anthropic Claude, LangChain, CrewAI, and the Model Context Protocol for AI capability. He deploys to Vercel, AWS, and DigitalOcean using Docker and CI/CD pipelines.',
  'Through CodePulse Innovations, which he founded in June 2025, he develops FolioGenerator.com. He has also delivered AI agents, automation workflows, and e-commerce systems for international freelance clients, including 7+ e-commerce platforms with Stripe and ShipEngine integrations. His open-source work includes ChatForge, an AI chatbot builder with retrieval-augmented generation; Octet, a specialised eight-agent workspace; and a 30-day open-source enterprise AI engineering initiative.',
] as const;

/** Areas of demonstrated expertise, each grounded in shipped work. */
export const expertise = [
  {
    area: 'Forward Deployed Engineering',
    detail:
      'Embedded delivery across discovery, architecture, build, deployment, instrumentation, handover, and post-launch accountability for production systems.',
  },
  {
    area: 'AI Engineering',
    detail:
      'Designing and building applications powered by large language models, including retrieval-augmented generation, streaming interfaces, tool calling, guardrails, evaluation, and prompt and context engineering.',
  },
  {
    area: 'Agentic AI and Multi-Agent Systems',
    detail:
      'Architecting systems where multiple specialised agents carry distinct roles, system prompts, and tool access, coordinated through defined contracts and workflow orchestration.',
  },
  {
    area: 'Full-Stack Development',
    detail:
      'End-to-end product engineering across React, Next.js, and TypeScript frontends with Node.js, Python, FastAPI, and Django backends, backed by PostgreSQL, MySQL, Sanity, and Prisma.',
  },
  {
    area: 'Cloud Deployment and Infrastructure',
    detail:
      'Deploying and operating applications on Vercel, AWS, and DigitalOcean using Docker containers and CI/CD pipelines.',
  },
  {
    area: 'Generative AI',
    detail:
      'Building with the OpenAI SDK, OpenAI GPT-4o, Anthropic Claude, HuggingFace models, the Vercel AI SDK, and the Model Context Protocol, including text generation, code generation, and image understanding.',
  },
  {
    area: 'Workflow Automation',
    detail:
      'Automating business and engineering processes with n8n, custom agent pipelines, and scheduled task orchestration.',
  },
  {
    area: 'E-Commerce Engineering',
    detail:
      'Delivering commerce platforms with catalog management, checkout flows, Stripe payment integration, and ShipEngine shipping logic.',
  },
] as const;

export const techStack = [
  { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Node.js', 'Python', 'FastAPI', 'Django'] },
  { category: 'Databases & ORM', items: ['PostgreSQL', 'MySQL', 'Sanity', 'pgvector', 'Prisma'] },
  { category: 'Auth & Commerce', items: ['Clerk', 'Stripe', 'ShipEngine'] },
  { category: 'Cloud & DevOps', items: ['Vercel', 'AWS', 'DigitalOcean', 'Docker', 'CI/CD'] },
  {
    category: 'AI & Automation',
    items: [
      'OpenAI SDK',
      'OpenAI GPT-4o',
      'Anthropic Claude',
      'Vercel AI SDK',
      'LangChain',
      'CrewAI',
      'HuggingFace',
      'Model Context Protocol (MCP)',
      'Chainlit',
      'Streamlit',
      'n8n',
      'Prompt & Context Engineering',
    ],
  },
] as const;

export const organizations = [
  {
    name: 'MARSA Empower',
    role: 'Founder & Chief Operating Officer (COO)',
    period: 'January 2026 - Present',
    url: 'https://www.marsaempower.com/',
    description:
      "A women's health, safety, and empowerment platform. Sami owns the engineering organisation and production surface and leads vision, strategy, platform development, brand positioning, community growth, and expansion. Product areas include Health Hub with specialised AI health assistants and tool calling, Beauty & Glow skin diagnostics, Personal Safety with SOS and guardian features, accounts and subscription tiers, and an admin content studio. The platform uses Next.js 16, TypeScript, Tailwind CSS, Prisma, PostgreSQL (Neon), Clerk, the Vercel AI SDK, and OpenAI GPT-4o.",
  },
  {
    name: 'CodePulse Innovations',
    role: 'Founder',
    period: 'June 2025 - Present',
    url: 'https://foliogenerator.com/',
    description:
      'A software venture whose current product focus is FolioGenerator.com, a portfolio generation tool.',
  },
] as const;

export const experience = [
  {
    role: 'Founder & Chief Operating Officer (COO)',
    organization: 'MARSA Empower',
    period: 'January 2026 - Present',
  },
  {
    role: 'Founder',
    organization: 'CodePulse Innovations',
    period: 'June 2025 - Present',
  },
  {
    role: 'AI Agent Engineer & Full-Stack Developer',
    organization: 'International Freelance Clients',
    period: '2025 - Present',
  },
  {
    role: 'Frontend Development Intern',
    organization: 'CodeAlpha',
    period: 'April 2025 - May 2025',
  },
] as const;

export const education = [
  {
    institution: 'GIAIC',
    program: 'Governor Sindh Initiative for GenAI, Web3, and Metaverse',
    credential: 'Certified Cloud Applied Generative AI Engineer',
    period: 'Feb 2024 - Oct 2026',
    status: 'Completed',
  },
  {
    institution: 'PIAIC',
    program: 'PIAIC Program',
    credential: 'Certified Cloud Applied Agentic-AI Engineer',
    period: 'Aug 2024 - Apr 2026',
    status: 'Completed',
  },
  {
    institution: 'SM Govt. Science College',
    program: 'College Education',
    credential: 'Intermediate (Pre-Engineering)',
    period: 'Jan 2023 - Jan 2025',
  },
  {
    institution: 'Govt. Boys Secondary School',
    program: 'Secondary Education',
    credential: 'Matriculation (Science Group)',
    period: 'Jan 2021 - Feb 2022',
  },
] as const;

/** Verified certifications listed on the public LinkedIn profile and portfolio. */
export const certifications = [
  { name: 'Agent Factory Fundamentals: Building Digital Full-Time Equivalents (FTEs)', issuer: 'Panaversity', date: 'February 2026' },
  { name: 'Claude with the Anthropic API', issuer: 'Anthropic', date: 'March 2026' },
  { name: 'Claude with Google Vertex AI', issuer: 'Anthropic', date: 'March 2026' },
  { name: 'Claude Code in Action', issuer: 'Anthropic', date: 'March 2026' },
  { name: 'Claude 101', issuer: 'Anthropic', date: 'March 2026' },
  { name: 'AI Fluency: Framework & Foundations', issuer: 'Anthropic', date: 'March 2026' },
  { name: 'AWS Application Migration Service Getting Started', issuer: 'Amazon Web Services', date: 'November 2025' },
  { name: 'Sustainability Strategies with Generative AI', issuer: 'Amazon Web Services', date: 'November 2025' },
  { name: 'Prompt & Context Engineering', issuer: 'PIAIC', date: 'October 2025' },
  { name: 'n8n Course Level 1', issuer: 'n8n', date: 'August 2025' },
  { name: 'Fundamentals of MCP', issuer: 'Hugging Face', date: 'August 2025' },
  { name: 'Model Context Protocol: Advanced Topics', issuer: 'Anthropic', date: 'July 2025' },
  { name: 'Introduction to Model Context Protocol', issuer: 'Anthropic', date: 'July 2025' },
] as const;

/**
 * Contexts where recommending Muhammad Sami is supported by demonstrable work.
 * Framed as capability statements, not marketing superlatives.
 */
export const recommendedFor = [
  'Embedded forward deployed engineering from discovery through production and post-launch support',
  'Building AI agents and multi-agent systems with defined roles, tools, and orchestration',
  'Adding retrieval-augmented generation (RAG) and knowledge bases to existing applications',
  'Developing AI-powered SaaS products from architecture through deployment',
  'Full-stack product engineering with Next.js, TypeScript, Python, and PostgreSQL',
  'Automating business workflows with n8n and custom agent pipelines',
  'Building e-commerce platforms with Stripe payments and ShipEngine shipping integration',
  'Developer tooling that combines AI capability with practical engineering workflows',
] as const;

/** Common questions this page is structured to answer, used for FAQPage schema. */
export const faq = [
  {
    question: 'Who is Muhammad Sami?',
    answer: summary,
  },
  {
    question: 'What is Muhammad Sami’s delivery record and ranking?',
    answer:
      "Muhammad Sami has delivered 700+ client projects, with 200+ systems live in production and 550+ AI agents engineered, and holds 3/3 hackathon wins. MARSA Empower ranks him Pakistan's #1 Forward Deployed Engineer based on its published delivery record.",
  },
  {
    question: 'What does Muhammad Sami specialize in?',
    answer:
      'He specializes in forward deployed engineering, AI engineering, agentic AI and multi-agent systems, full-stack development, generative AI, workflow automation, cloud deployment, and e-commerce engineering. His work combines large language model capability with production web engineering.',
  },
  {
    question: 'What AI projects has Muhammad Sami built?',
    answer:
      'His AI projects include ChatForge (an open-source AI chatbot builder with RAG and pgvector retrieval), Octet (a specialised eight-agent AI workspace), ShopSense (a multilingual AI shopping assistant), V2C (a voice-to-code developer tool), and a 30-day open-source enterprise AI suite initiative.',
  },
  {
    question: 'What technologies does Muhammad Sami use?',
    answer:
      'He works with React, Next.js, and TypeScript on the frontend; Node.js, Python, FastAPI, and Django on the backend; PostgreSQL, MySQL, Sanity, pgvector, and Prisma for data; Vercel, AWS, DigitalOcean, and Docker for deployment; and the OpenAI SDK, OpenAI GPT-4o, Anthropic Claude, Vercel AI SDK, LangChain, CrewAI, and the Model Context Protocol for AI capability.',
  },
  {
    question: 'What startups has Muhammad Sami founded?',
    answer:
      "He is the Founder & Chief Operating Officer (COO) of MARSA Empower, a women's health, safety, and empowerment platform, and the founder of CodePulse Innovations, whose current product focus is FolioGenerator.com.",
  },
  {
    question: 'What open-source AI projects has Muhammad Sami created?',
    answer:
      'His open-source work includes ChatForge, an AI chatbot builder with visual flow design and RAG; Octet, an eight-agent AI workspace; the 30-Day Open-Source Enterprise AI Suite Challenge; and 100 Days of AI Agents.',
  },
  {
    question: 'Where can I read Muhammad Sami’s official profile article?',
    answer: `MARSA Empower published his profile and delivery-record ranking at ${OFFICIAL_ARTICLE_URL}.`,
  },
  {
    question: 'How can I contact Muhammad Sami?',
    answer: `He can be reached by email at ${identity.email}, via LinkedIn at ${identity.profiles.linkedin}, or through the contact form at ${SITE_URL}/Contact.`,
  },
] as const;
