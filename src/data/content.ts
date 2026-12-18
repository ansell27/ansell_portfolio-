/**
 * ALL site content lives in this file.
 * Edit text here; you should not need to touch any component.
 * Anything marked with `TODO:` is a placeholder that is shown on the page until you replace it.
 */

export const TODO = 'TODO';

export interface Link {
  label: string;
  /** `null` means "not provided yet" and a TODO badge is rendered instead of a link. */
  href: string | null;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  details: string[];
  tech: string[];
  github: string | null;
  demo: string | null;
  /** Path (in /public) or URL of a demo video. `null` shows a "video coming soon" slot. */
  video: string | null;
}

export interface Job {
  company: string;
  location?: string;
  year: string;
  /** `null` renders a visible TODO placeholder. */
  role: string | null;
  points: string[];
}

export interface SkillGroup {
  category: string;
  /** Hex colour used for this group in the 3D tag cloud. */
  color: string;
  items: string[];
}

export const site = {
  url: 'https://ansell-abraham.vercel.app', // TODO: replace with your real domain
  resume: '/Ansell_Abraham_Resume.pdf',
  formspreeId: import.meta.env.VITE_FORMSPREE_ID as string | undefined,
};

export const profile = {
  name: 'Ansell Abraham',
  tagline: 'AI & ML Engineer in the making',
  focus: ['Conversational AI', 'LLM Agents', 'Voice Bots', 'Quantum Computing'],
  location: 'Bangalore, India',
  email: 'ansellabraham@gmail.com',
  phone: '+91 9037164854',
  phoneHref: '+919037164854',
  linkedin: 'https://www.linkedin.com/in/ansell-abraham',
  linkedinLabel: 'linkedin.com/in/ansell-abraham',
  github: 'https://github.com/ansell27',
  githubLabel: 'github.com/ansell27',
};

export const about = {
  bio: [
    'I am a Computer Science student (AI & ML, Hons. in Quantum Computing) at CHRIST (Deemed to be University), Bangalore.',
    'I build AI agent and natural-language automation workflows, integrate REST APIs and JSON, and debug production builds through systematic QA and log-based root-cause analysis.',
    'I am especially interested in Conversational AI, LLMs, chatbots and voice bots. I learn new platforms fast, work well with minimal hand-holding, and own deliverables end to end.',
  ],
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Hindi', level: 'Fluent (spoken)' },
    { name: 'Malayalam', level: 'Native' },
  ],
  lookingFor:
    'Internship and entry-level roles in Conversational AI, LLM agents, voice bots and ML engineering.',
};

export const experience: Job[] = [
  {
    company: 'Singularity Games Pvt. Ltd. (BattleBucks)',
    year: '2026',
    role: null, // TODO: add your role title, e.g. "QA / Automation Intern"
    points: [
      'Root-cause debugging across builds, tracing issues through game states and functions and documenting findings for the dev team.',
      'Logged, tracked and reported issues in Jira in a structured QA workflow; automated parts of testing with OpenCode; collaborated cross-functionally via Slack.',
    ],
  },
  {
    company: 'Eqsoft Business Solutions Pvt. Ltd.',
    location: 'Thrissur',
    year: '2025',
    role: null, // TODO: add your role title, e.g. "Software Development Intern"
    points: [
      'Built a production-ready mobile expense tracker (Money Tracker) with Flutter, .NET Core Web API and SQL Server, owning the full lifecycle from design to deployment.',
      'Integrated REST APIs end to end with JSON payloads for reliable client-backend data flow.',
      'Engineered authentication, CRUD operations and calendar-based tracking logic from business requirements.',
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'vapi-booking',
    title: 'Vapi AI Appointment Booking Automation',
    summary:
      'A voice assistant that books appointments through natural conversation and logs them to Google Sheets.',
    details: [
      'The assistant collects customer, service, date and time details through natural conversation.',
      'Connected to n8n via webhooks, it parses tool-call JSON, logs confirmed bookings to Google Sheets and returns structured results to the assistant via Respond-to-Webhook.',
    ],
    tech: ['Vapi', 'n8n', 'Google Sheets', 'Webhooks', 'JSON'],
    github: null,
    demo: null,
    video: null,
  },
  {
    id: 'jira-agent',
    title: 'Agentic AI Jira Automation',
    summary: 'Report and retrieve Jira issues through natural-language chat on WhatsApp.',
    details: [
      'Users report and retrieve Jira issues through natural-language chat over WhatsApp.',
      'Prompts were tuned to turn unstructured chat into structured Jira issues (bug details, steps, priority) in a single JSON-configured pipeline.',
    ],
    tech: ['n8n', 'WhatsApp', 'Jira API', 'LLM Agents'],
    github: null,
    demo: null,
    video: null,
  },
  {
    id: 'food-recognition',
    title: 'Deep Learning Food Recognition System',
    summary: 'An end-to-end image classifier deployed as a live Streamlit app.',
    details: [
      'An end-to-end ML pipeline covering preprocessing, augmentation, training, validation and real-time inference.',
      'Deployed as a live, interactive Streamlit app.',
    ],
    tech: ['EfficientNet', 'Streamlit'],
    github: null,
    demo: null,
    video: null,
  },
  {
    id: 'quantum-compression',
    title: 'Quantum Adaptive Image Compression with Integrity Verification',
    summary:
      'Image compression that combines the Quantum Fourier Transform with PCA, plus tamper detection.',
    details: [
      'Combines the Quantum Fourier Transform with PCA to preserve the most visually important regions of an image.',
      'Includes a tamper-detection layer that verifies whether a compressed image has been altered.',
      'Formally reviewed and recognised by the Society for Electronic Transactions and Security (SETS).',
    ],
    tech: ['QFT', 'PCA'],
    github: null,
    demo: null,
    video: null,
  },
];

export const skills: SkillGroup[] = [
  {
    category: 'Conversational AI / LLM',
    color: '#22d3ee',
    items: [
      'Prompt Engineering',
      'LLM Agent Design & Automation',
      'Voice AI (Vapi)',
      'n8n workflow design',
    ],
  },
  {
    category: 'APIs & Integration',
    color: '#38bdf8',
    items: [
      'REST API design & integration',
      'API troubleshooting',
      'JSON',
      'CRUD',
      'System integration',
    ],
  },
  { category: 'Languages', color: '#a78bfa', items: ['Python', 'Java', 'C', 'C#'] },
  {
    category: 'AI / ML',
    color: '#8b5cf6',
    items: ['Deep Learning', 'Transfer Learning', 'Computer Vision', 'PCA', 'QFT'],
  },
  {
    category: 'Frameworks',
    color: '#67e8f9',
    items: ['Flutter', '.NET Core', 'Streamlit', 'EfficientNet'],
  },
  { category: 'Databases', color: '#c4b5fd', items: ['SQL Server', 'MongoDB'] },
  {
    category: 'Tools',
    color: '#7dd3fc',
    items: ['n8n', 'Vapi', 'Git', 'Jira', 'OpenCode', 'Slack', 'Unity Hub', 'Canva'],
  },
  {
    category: 'Debugging & QA',
    color: '#a5b4fc',
    items: ['Root-cause analysis', 'Log/transcript analysis', 'Structured bug reporting'],
  },
  {
    category: 'Soft skills',
    color: '#e0e7ff',
    items: [
      'End-to-end ownership',
      'Client-facing communication',
      'Cross-functional collaboration',
    ],
  },
];

export const education = {
  university: {
    name: 'CHRIST (Deemed to be University), Bangalore',
    degree: 'B.Tech in Computer Science (AI & ML), Hons. in Quantum Computing',
    when: 'Expected May 2027',
    gpa: '3.0 / 4.0',
    coursework: [
      'Machine Learning',
      'Quantum Computing',
      'Data Structures',
      'Database Systems',
      'Computer Networks',
      'Operating Systems',
    ],
  },
  school: {
    name: 'Gulf Indian School, Kuwait',
    detail: 'Studied up to 12th standard.',
    // TODO: add board and years if you want them shown
    extra: null as string | null,
  },
  certifications: [
    { title: 'Operating Systems', issuer: 'Scaler', year: '2025' },
    { title: 'Networking Basics', issuer: 'Cisco', year: '2025' },
    { title: 'Project Management', issuer: 'Swayam', year: '2025' },
    { title: 'Introduction to MongoDB', issuer: 'MongoDB', year: '2025' },
    { title: '24-Hour Hackathon Challenge', issuer: 'Achievement', year: '2024' },
  ],
};

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
