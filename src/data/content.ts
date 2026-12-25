export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  iconKey: 'globe' | 'workflow' | 'sparkles' | 'plug';
  whatsappTopic: string;
}

export const services: ServiceItem[] = [
  {
    index: '01',
    title: 'Website Development',
    description:
      'Clean, responsive websites structured to communicate clearly, load smoothly, and turn visitors into conversations.',
    deliverables: [
      'Business Websites',
      'Portfolio Websites',
      'Landing Pages',
      'Responsive Websites',
      'Website UI/UX',
    ],
    iconKey: 'globe',
    whatsappTopic: 'Website Development',
  },
  {
    index: '02',
    title: 'Business Automation',
    description:
      'Practical workflow automation designed to remove repetitive manual steps and keep business processes connected.',
    deliverables: [
      'Workflow Automation',
      'n8n Automation',
      'WhatsApp Automation',
      'Appointment Booking Systems',
      'Lead Management',
    ],
    iconKey: 'workflow',
    whatsappTopic: 'Business Automation',
  },
  {
    index: '03',
    title: 'AI Solutions',
    description:
      'Thoughtful AI integrations that assist customer conversations, organize requests, and support everyday workflows.',
    deliverables: [
      'AI Chatbots',
      'AI Agents',
      'Intelligent Assistants',
      'AI-powered Business Workflows',
    ],
    iconKey: 'sparkles',
    whatsappTopic: 'AI Solutions',
  },
  {
    index: '04',
    title: 'API & System Integration',
    description:
      'Reliable connections between web interfaces, messaging platforms, databases, and third-party business tools.',
    deliverables: [
      'Third-party API Integration',
      'WhatsApp API Integration',
      'Database Integration',
      'Automation Integrations',
    ],
    iconKey: 'plug',
    whatsappTopic: 'API & System Integration',
  },
];

export interface SkillCategory {
  title: string;
  description: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming',
    description: 'Core languages used for logic, scripting, and web development.',
    items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Automation',
    description: 'Tools and protocols for connecting apps and orchestrating workflows.',
    items: ['n8n', 'WhatsApp Cloud API', 'REST APIs', 'Webhooks'],
  },
  {
    title: 'Development & Data',
    description: 'Everyday engineering environment, databases, and version control.',
    items: ['VS Code', 'Git', 'GitHub', 'MySQL', 'Eclipse', 'Apache'],
  },
  {
    title: 'AI & Productivity',
    description: 'Modern platforms explored for intelligent automation workflows.',
    items: ['AI APIs', 'AI Agents', 'AI/ML Exposure', 'Automation Tools'],
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: "Understand the client's problem and requirements.",
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Design the solution and technical workflow.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Develop the website, software, or automation.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Test, optimize, and deliver the solution.',
  },
];

export const terminalEntries = [
  {
    command: 'whoami()',
    lines: ['Shivansh', 'Automation Engineer & Web Developer'],
  },
  {
    command: 'focus()',
    lines: [
      '- Business Automation',
      '- Modern Web Development',
      '- AI-powered Solutions',
    ],
  },
  {
    command: 'tools()',
    lines: ['- Python', '- JavaScript', '- HTML / CSS', '- n8n', '- APIs', '- AI Tools'],
  },
  {
    command: 'status()',
    lines: ['Available for new projects'],
    accent: true,
  },
] as const;
