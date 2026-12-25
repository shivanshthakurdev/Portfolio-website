export type ProjectFilter = 'all' | 'websites' | 'automation' | 'software';

export interface WorkflowNode {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  categoryLabel: string;
  filterTags: Exclude<ProjectFilter, 'all'>[];
  status: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  techStack: string[];
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  howItWorks: string[];
  architectureNodes: WorkflowNode[];
  galleryNotes: {label: string; caption: string}[];
  liveDemoUrl: string;
  githubUrl: string;
}

export const projectFilterOptions: {value: ProjectFilter; label: string}[] = [
  {value: 'all', label: 'All Projects'},
  {value: 'websites', label: 'Websites'},
  {value: 'automation', label: 'Automation & AI'},
  {value: 'software', label: 'Software'},
];

/**
 * Editable central project list.
 * Replace image paths, descriptions, statuses, liveDemoUrl, and githubUrl as projects evolve.
 */
export const projects: ProjectItem[] = [
  {
    id: 'whatsapp-ai-clinic',
    index: '01',
    title: 'WhatsApp AI Clinic Appointment Automation',
    categoryLabel: 'AI & Business Automation',
    filterTags: ['automation'],
    status: 'In Progress / Development',
    shortDescription:
      'An automation concept designed to help patients interact with a clinic through WhatsApp, choose appointment types, share required details, and submit doctor appointment requests.',
    image: '/src/assets/images/project_whatsapp_clinic_1798207017997.jpg',
    imageAlt:
      'Dark smoked glass routing tiles connected by soft mint optical lines representing an automated clinic messaging flow',
    imageCaption: 'Concept visual — workflow currently in development',
    techStack: ['n8n', 'WhatsApp Cloud API', 'AI Integration', 'Database'],
    overview:
      'A conversational appointment-request concept exploring how clinics can guide patients through structured WhatsApp prompts instead of juggling unstructured phone calls and manual intake messages.',
    problemStatement:
      'Front-desk teams often handle repetitive appointment requests manually across calls and chat messages, leading to missed details, language friction, and slow follow-up.',
    proposedSolution:
      'A guided WhatsApp workflow powered by n8n automation and AI assistance that collects preferred language, urgency type, preferred date, and essential patient details before logging a structured appointment request.',
    howItWorks: [
      'Patient initiates a chat and selects a preferred language.',
      'Workflow asks whether the request is for a normal or emergency appointment.',
      'Patient selects a preferred appointment date and provides required basic information.',
      'Structured request data is routed through n8n toward database storage and clinic review.',
    ],
    architectureNodes: [
      {step: '01', title: 'WhatsApp Cloud API', detail: 'Receives patient message & delivers guided replies'},
      {step: '02', title: 'n8n Orchestrator', detail: 'Manages language, urgency & date branching'},
      {step: '03', title: 'AI Assistance', detail: 'Interprets free-text replies & structures inputs'},
      {step: '04', title: 'Database Record', detail: 'Saves structured appointment requests for staff'},
    ],
    galleryNotes: [
      {
        label: 'System Concept',
        caption: 'No live clinic integration is claimed — this project documents an active development concept and workflow direction.',
      },
    ],
    liveDemoUrl: '',
    githubUrl: '',
  },
  {
    id: 'custom-business-automation',
    index: '02',
    title: 'Custom Business Automation',
    categoryLabel: 'Automation',
    filterTags: ['automation', 'software'],
    status: 'Add project details later',
    shortDescription:
      'A customizable business workflow automation framework showing how repetitive manual operations can be connected through APIs, webhooks, and intelligent routing.',
    image: '/src/assets/images/project_business_automation_1798207019585.jpg',
    imageAlt:
      'Isometric matte black relay blocks connected by brushed rails and subtle mint pathways symbolizing workflow automation',
    imageCaption: 'Concept visual — specific case study details editable',
    techStack: ['n8n', 'REST APIs', 'Webhooks', 'Python'],
    overview:
      'Designed as a modular showcase for connecting everyday business tools — capturing inbound leads, routing notifications, syncing spreadsheets or databases, and reducing manual copy-paste work.',
    problemStatement:
      'Small teams frequently lose time moving the same data between forms, chat apps, emails, and internal records manually.',
    proposedSolution:
      'Connect triggers, validation steps, and destination services through documented automation workflows that remain easy to inspect and extend.',
    howItWorks: [
      'Event trigger fires from a web form, webhook, or scheduled check.',
      'Data is cleaned, validated, and routed according to clear business rules.',
      'Target APIs, messaging channels, or records are updated automatically.',
      'Specific implementation details and screenshots can be added as client workflows are documented.',
    ],
    architectureNodes: [
      {step: '01', title: 'Event Trigger', detail: 'Form submission, webhook, or incoming message'},
      {step: '02', title: 'Rule Processing', detail: 'Validation, formatting & conditional branching'},
      {step: '03', title: 'Service Connectors', detail: 'REST APIs, n8n nodes & notification hooks'},
      {step: '04', title: 'Structured Output', detail: 'Synced records & team alerts'},
    ],
    galleryNotes: [
      {
        label: 'Modular Blueprint',
        caption: 'Visual illustration of connected automation steps. Replace with actual workflow exports once ready.',
      },
    ],
    liveDemoUrl: '',
    githubUrl: '',
  },
  {
    id: 'website-development-projects',
    index: '03',
    title: 'Website Development Projects',
    categoryLabel: 'Web Development',
    filterTags: ['websites'],
    status: 'Add screenshots & live URLs later',
    shortDescription:
      'A curated collection slot for responsive websites, business landing pages, and custom user interfaces crafted with modern frontend tooling.',
    image: '/src/assets/images/project_web_intranet_1798208815068.jpg',
    imageAlt:
      'Vibrant semi-flat illustration of a responsive intranet setup showcasing customizable tools across desktop, laptop, tablet, and mobile devices',
    imageCaption: 'Concept visual — real site screenshots to be added',
    techStack: ['HTML / CSS', 'JavaScript', 'Responsive UI', 'Performance'],
    overview:
      'A dedicated showcase space for business websites, landing pages, and personal web projects built with attention to spacing, visual hierarchy, mobile responsiveness, and clarity.',
    problemStatement:
      'Businesses need clean, fast, mobile-friendly websites that explain what they offer immediately and make contacting them effortless.',
    proposedSolution:
      'Editorial typography, disciplined responsive grids, clear navigation, and focused calls to action tailored to each project.',
    howItWorks: [
      'Clarify audience goals and page hierarchy before designing components.',
      'Build semantic, responsive layouts tested across mobile, tablet, and desktop widths.',
      'Update this entry with verified screenshots, project notes, and live URLs as sites launch.',
    ],
    architectureNodes: [
      {step: '01', title: 'Structure & Copy', detail: 'Clear messaging & content hierarchy'},
      {step: '02', title: 'Responsive Design', detail: 'Adaptive grids across phones, tablets & desktops'},
      {step: '03', title: 'Interactive Polish', detail: 'Accessible menus, forms & smooth transitions'},
      {step: '04', title: 'SEO & Launch', detail: 'Metadata, performance tuning & live link'},
    ],
    galleryNotes: [
      {
        label: 'Interface Collection',
        caption: 'Vibrant semi-flat illustration showing responsive multi-device tools until live website screenshots are uploaded.',
      },
    ],
    liveDemoUrl: '',
    githubUrl: '',
  },
];
