import {
  MessageSquare,
  PhoneCall,
  Eye,
  MonitorSmartphone,
  FileSearch,
  Workflow,
  Network,
  ShieldCheck,
  Headphones,
  Stethoscope,
  Landmark,
  ShoppingBag,
  Building,
  Truck,
  GraduationCap,
  Plane,
  Brain,
  Database,
  Plug,
  Users,
  Mic,
  Languages,
  Camera,
  ScanText,
  Layers,
  Radio,
  ClipboardCheck,
  Lock,
  ShoppingCart,
  type LucideIcon,
} from 'lucide-react';

export interface Service {
  icon: LucideIcon;
  title: string;
  tagline: string;
  description: string;
  points: string[];
  badge: string;
  accent: string;
}

export const SERVICES: Service[] = [
  {
    icon: PhoneCall,
    title: 'Voice AI Agents',
    tagline: 'Talk, don\'t type',
    description:
      'Production voice agents built on realtime speech-to-speech models — answering calls, running outbound campaigns and resolving requests with sub-second, interruptible conversation in 30+ languages.',
    points: [
      'Inbound reception, outbound campaigns and follow-ups',
      'Realtime speech-to-speech with natural barge-in',
      'Books, updates and transacts in your CRM mid-call',
      'Warm transfer to a human with full context',
    ],
    badge: 'Realtime',
    accent: '#06b6d4',
  },
  {
    icon: MessageSquare,
    title: 'Chat AI Agents',
    tagline: 'Always on, everywhere',
    description:
      'Omnichannel conversational agents with persistent memory and a consistent brand voice — on your website, WhatsApp, Slack, Teams and in-app — that resolve issues instead of deflecting them.',
    points: [
      'Website, WhatsApp, Slack, Teams and in-app',
      'Persistent memory across sessions and channels',
      'Generative UI: forms, cards and approvals in-chat',
      'Seamless human handoff with full transcript',
    ],
    badge: 'Most popular',
    accent: '#3b82f6',
  },
  {
    icon: Eye,
    title: 'Vision AI Agents',
    tagline: 'Agents that can see',
    description:
      'Multimodal agents that read documents, inspect images and video, and understand screens — extracting structured data and acting on what they see in real time.',
    points: [
      'Invoice, ID, form and contract extraction',
      'Visual quality and defect inspection',
      'Video, screenshot and screen understanding',
      'Photo-based field, site and claims reporting',
    ],
    badge: 'Multimodal',
    accent: '#14b8a6',
  },
  {
    icon: MonitorSmartphone,
    title: 'Computer-Use & Browser Agents',
    tagline: 'No API? No problem',
    description:
      'Agents that operate real browsers and desktops — clicking, typing and reading the screen — to run portals, legacy systems and SaaS tools that were never built to integrate.',
    points: [
      'Browser and desktop automation at production scale',
      'Legacy portals and mainframes without APIs',
      'Forms, claims, onboarding and back-office flows',
      'Self-healing selectors when the UI changes',
    ],
    badge: 'No API needed',
    accent: '#f59e0b',
  },
  {
    icon: FileSearch,
    title: 'Knowledge & Agentic RAG',
    tagline: 'Grounded in your truth',
    description:
      'Retrieval agents that plan, search and verify across your documents, tickets and databases — with citations, permissions and fresh context, not one-shot vector lookups.',
    points: [
      'Agentic retrieval that plans and re-queries',
      'Hybrid vector, keyword and graph search',
      'Answer-level citations and permission-aware access',
      'Continuous sync from the systems you own',
    ],
    badge: 'Grounded',
    accent: '#0ea5e9',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation Agents',
    tagline: 'Work that finishes itself',
    description:
      'Durable, multi-step agents that own a business process end to end — intake, decisions, approvals, system updates and follow-ups — with humans in the loop where the risk is real.',
    points: [
      'End-to-end process ownership with durable execution',
      'Approval, escalation and exception paths',
      'ERP, CRM, helpdesk and ticketing actions',
      'Full audit trail for every step and decision',
    ],
    badge: 'High ROI',
    accent: '#10b981',
  },
  {
    icon: Network,
    title: 'Multi-Agent Orchestration',
    tagline: 'A team, not a tool',
    description:
      'Supervisor and specialist agent teams that plan, delegate and review each other\'s work — wired together with open standards like MCP and A2A, not brittle glue code.',
    points: [
      'Supervisor, planner and specialist patterns',
      'MCP-native tool access, A2A agent delegation',
      'Shared memory, task queues and retries',
      'Deterministic guardrails around autonomy',
    ],
    badge: 'Enterprise',
    accent: '#6366f1',
  },
  {
    icon: ShoppingCart,
    title: 'Agentic Commerce Agents',
    tagline: 'Agents that can transact',
    description:
      'Agents that shop, checkout and settle — discovering products, comparing options and completing purchases under user-approved mandates, spend limits and open payment protocols.',
    points: [
      'ACP and UCP checkout with merchant systems',
      'AP2 mandates and x402 machine payments',
      'User-authorised spend limits and approvals',
      'Receipts, reconciliation and dispute trails',
    ],
    badge: 'New in 2026',
    accent: '#f97316',
  },
  {
    icon: ShieldCheck,
    title: 'Evals, Safety & Observability',
    tagline: 'Ship agents you can trust',
    description:
      'Evaluation suites, tracing and policy guardrails that make agent quality measurable — so every release ships with evidence, and autonomy grows only as trust is earned.',
    points: [
      'Automated regression evals and red-teaming in CI',
      'End-to-end traces of prompts, tools and cost',
      'PII redaction and prompt-injection guardrails',
      'Audit-ready logs for regulated deployments',
    ],
    badge: 'Production ready',
    accent: '#f43f5e',
  },
];

export interface Capability {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: string;
}

export const CAPABILITIES: Capability[] = [
  {
    icon: Brain,
    title: 'Context Engineering',
    description:
      'The discipline that replaced prompt tweaking: the right knowledge, memory, tools and constraints assembled for every step — not a cleverer prompt.',
    accent: '#06b6d4',
  },
  {
    icon: Database,
    title: 'Persistent Agent Memory',
    description:
      'Short-term working memory plus long-term, cross-session memory, so agents remember customers, preferences and open issues — and know what to forget.',
    accent: '#3b82f6',
  },
  {
    icon: Mic,
    title: 'Realtime Voice Pipeline',
    description:
      'Streaming speech-to-speech with turn detection, barge-in and expressive voices tuned for natural, interruptible conversation at consumer scale.',
    accent: '#14b8a6',
  },
  {
    icon: Plug,
    title: 'MCP-Native Tool Access',
    description:
      'Typed, auditable tools exposed through the Model Context Protocol — connect a new SaaS product or internal API in hours, not weeks, without lock-in.',
    accent: '#f59e0b',
  },
  {
    icon: MonitorSmartphone,
    title: 'Browser & Desktop Control',
    description:
      'Computer-use agents that operate real interfaces when no API exists, with human confirmation on risky or irreversible actions.',
    accent: '#f97316',
  },
  {
    icon: Network,
    title: 'Multi-Agent Orchestration',
    description:
      'Planner, worker and reviewer agents coordinated over A2A with shared state, retries and clear ownership of every task.',
    accent: '#6366f1',
  },
  {
    icon: ShoppingCart,
    title: 'Agentic Commerce & Payments',
    description:
      'Checkout, payment mandates and machine-to-machine settlement through ACP, AP2 and x402 — with spend limits and user authorisation built in.',
    accent: '#eab308',
  },
  {
    icon: Languages,
    title: 'Multilingual by Default',
    description:
      'Voice and chat agents that detect and switch language mid-conversation across 30+ locales, including natural code-switching.',
    accent: '#10b981',
  },
  {
    icon: ClipboardCheck,
    title: 'Evals, Observability & Guardrails',
    description:
      'Golden datasets, simulations and LLM-as-judge scoring gate every release, while traces, PII redaction and policy guardrails keep production honest.',
    accent: '#f43f5e',
  },
  {
    icon: Users,
    title: 'Graduated Autonomy',
    description:
      'Agents start in assist mode and earn autonomy as reliability is proven — with approvals, escalation rules and reviewer queues for decisions that carry real risk.',
    accent: '#ec4899',
  },
  {
    icon: Lock,
    title: 'Security, Identity & Compliance',
    description:
      'Agent identity, least-privilege permissions, data residency, PII handling and audit-ready logs for regulated and EU AI Act-scoped deployments.',
    accent: '#64748b',
  },
  {
    icon: Layers,
    title: 'Model-Agnostic Routing',
    description:
      'Frontier reasoning models for the hard steps, small specialised models for the rest — routed per task for quality, latency and cost. Never locked to one vendor.',
    accent: '#0d9488',
  },
];

export interface Industry {
  icon: LucideIcon;
  title: string;
  useCase: string;
  accent: string;
}

export const INDUSTRIES: Industry[] = [
  {
    icon: Headphones,
    title: 'Customer Support',
    useCase:
      'Voice and chat agents that fully resolve tier-one contacts — refunds, plan changes and triage — then hand off with context, not just a transcript.',
    accent: '#06b6d4',
  },
  {
    icon: Stethoscope,
    title: 'Healthcare',
    useCase:
      'Patient intake, scheduling, prior-authorisation paperwork and insurance questions handled with strict privacy and audit controls.',
    accent: '#14b8a6',
  },
  {
    icon: Landmark,
    title: 'Financial Services',
    useCase:
      'Account servicing, KYC document review, collections outreach and compliant agent payments — every action auditable end to end.',
    accent: '#3b82f6',
  },
  {
    icon: ShoppingBag,
    title: 'E-commerce & Retail',
    useCase:
      'Personal shopping agents, instant order and returns resolution, and machine-customer checkout through agentic commerce protocols.',
    accent: '#f59e0b',
  },
  {
    icon: Building,
    title: 'Real Estate',
    useCase:
      'Instant lead response in under a minute, qualification, viewing bookings and long-nurture follow-up that never sleeps.',
    accent: '#0ea5e9',
  },
  {
    icon: Truck,
    title: 'Logistics',
    useCase:
      'Delivery exception calls, driver check-ins, track-and-trace and customs document processing from calls, email and scans.',
    accent: '#10b981',
  },
  {
    icon: GraduationCap,
    title: 'Education',
    useCase:
      'Enrolment advisors, multilingual student support and always-available tutoring grounded in your actual curriculum.',
    accent: '#f43f5e',
  },
  {
    icon: Plane,
    title: 'Travel & Hospitality',
    useCase:
      'Bookings, itinerary changes and disruption recovery across phone, chat and email — rebooking and refunds included.',
    accent: '#6366f1',
  },
];

export interface Step {
  number: string;
  title: string;
  description: string;
  color: string;
}

export const STEPS: Step[] = [
  {
    number: '01',
    title: 'Discover & Scope',
    description:
      'We map the workflow, the systems and the baseline numbers, then pick the narrowest agent that creates measurable value — not a science project.',
    color: '#06b6d4',
  },
  {
    number: '02',
    title: 'Design & Ground',
    description:
      'Persona, tone, guardrails and context are engineered: your knowledge, memory and tools are wired in through MCP so the agent acts from facts, not guesses.',
    color: '#3b82f6',
  },
  {
    number: '03',
    title: 'Build & Evaluate',
    description:
      'We build on the right models and voice stack, then prove it — golden datasets, simulations and red-teaming in CI before the agent ever faces a customer.',
    color: '#14b8a6',
  },
  {
    number: '04',
    title: 'Launch & Improve',
    description:
      'We launch in assist mode, then graduate autonomy as reliability is proven. Every conversation is traced; quality, cost and containment improve week over week.',
    color: '#10b981',
  },
];

export const TECH_ITEMS = [
  'Model Context Protocol (MCP)',
  'Agent2Agent (A2A)',
  'Agentic Commerce Protocol (ACP)',
  'Agent Payments Protocol (AP2)',
  'x402 Machine Payments',
  'OpenAI Agents SDK',
  'Claude Agent SDK',
  'Google ADK',
  'Gemini',
  'LangGraph',
  'CrewAI',
  'ElevenLabs Voice',
  'LiveKit Realtime',
  'Deepgram STT',
  'Twilio Telephony',
  'Temporal Durable Execution',
  'OpenTelemetry',
  'Vector & Graph Search',
  'PostgreSQL',
  'Supabase',
  'Python',
  'TypeScript',
  'Docker',
  'Kubernetes',
];

export interface Stat {
  value: string;
  label: string;
}

export const HERO_STATS: Stat[] = [
  { value: '9', label: 'Agent types in production' },
  { value: '30+', label: 'Languages supported' },
  { value: '<700ms', label: 'Voice response time' },
  { value: '24/7', label: 'Autonomous coverage' },
];

export interface Channel {
  icon: LucideIcon;
  label: string;
}

export const CHANNELS: Channel[] = [
  { icon: PhoneCall, label: 'Phone' },
  { icon: MessageSquare, label: 'Web chat' },
  { icon: Radio, label: 'WhatsApp' },
  { icon: Camera, label: 'Image & video' },
  { icon: ScanText, label: 'Documents' },
  { icon: MonitorSmartphone, label: 'Browser & desktop' },
  { icon: ShoppingCart, label: 'Agentic checkout' },
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: 'How long does it take to get a first agent live?',
    answer:
      'A single-workflow agent — an inbound voice agent or a support resolution agent — typically reaches production in two to four weeks. Larger programmes roll out in phases, starting where volume and pain are highest, with value proven before the next phase begins.',
  },
  {
    question: 'Will a voice agent sound robotic?',
    answer:
      'No. Realtime speech-to-speech models produce natural, expressive voices with human-like turn-taking and interruption handling. We tune pace, pronunciation and personality to your brand, and you approve the voice before launch.',
  },
  {
    question: 'What happens when the agent does not know the answer?',
    answer:
      'It says so, then escalates — it never invents. Every agent ships with defined fallback behaviour: warm handoff to a human, raise a ticket, or capture the details for a follow-up, with the full context attached.',
  },
  {
    question: 'Can the agents use our existing systems?',
    answer:
      'Yes. Where APIs exist we integrate directly, increasingly through MCP so a new tool connects in hours. Where they do not, computer-use agents operate the interface the way a person would — so legacy portals and mainframes are in scope too.',
  },
  {
    question: 'How do you keep quality from drifting?',
    answer:
      'Every deployment ships with an evaluation suite and full tracing. We score against golden datasets and run red-team suites on every change, monitor live conversations, and only expand autonomy when the evidence says it is safe.',
  },
  {
    question: 'Where does our data go?',
    answer:
      'Your data stays in systems you control. We configure retention, redaction, residency and access to match your policy, deploy in your own cloud when required, and produce the audit logs regulated and EU AI Act-scoped teams need.',
  },
  {
    question: 'What is MCP, and why should we care?',
    answer:
      'The Model Context Protocol is the open standard for connecting agents to tools and data — think USB-C for AI. It cuts integration time, keeps your stack portable across model vendors, and means the tools we build keep working as the ecosystem moves.',
  },
  {
    question: 'Can an agent really make payments or complete purchases?',
    answer:
      'Yes — safely. Using agentic commerce protocols like ACP, AP2 and x402, agents can check out or settle machine-to-machine within a user-approved mandate: spend limits, allowed merchants and step-up approval above thresholds. Every transaction carries a receipt and a full audit trail.',
  },
];

export const AGENT_TYPE_OPTIONS = [
  'Voice AI Agent',
  'Chat AI Agent',
  'Vision AI Agent',
  'Computer-Use / Browser Agent',
  'Knowledge / Agentic RAG Agent',
  'Workflow Automation Agent',
  'Multi-Agent System',
  'Agentic Commerce Agent',
  'Evals, Safety & Observability',
  'Not sure yet',
];
