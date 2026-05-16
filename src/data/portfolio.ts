export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'learning', label: 'Learning' },
] as const

export type SectionId = (typeof navLinks)[number]['id']

export const experience = [
  {
    period: '2022 — Present',
    role: 'Senior AI Product Manager',
    company: 'Tech Innovations Inc.',
    bullets: [
      'Led cross-functional teams to develop and launch 3 major LLM-powered enterprise features, increasing user retention by 25%.',
      'Defined product roadmap and strategy for the core AI orchestration platform.',
      'Established evaluation metrics for model performance and user satisfaction, bridging the gap between engineering and user needs.',
    ],
  },
  {
    period: '2019 — 2022',
    role: 'Product Manager',
    company: 'Data Dynamics Solutions',
    bullets: [
      'Managed the lifecycle of predictive analytics tools for financial sector clients.',
      'Conducted extensive user research to refine the onboarding experience, reducing time-to-value by 40%.',
      'Collaborated closely with data scientists to translate complex models into intuitive UI elements.',
    ],
  },
]

export const skillCategories = [
  {
    title: 'Product Strategy',
    tags: ['Roadmapping', 'GTM Strategy', 'User Research', 'Metrics Definition'],
  },
  {
    title: 'AI & ML',
    tags: [
      'LLM Integration',
      'Prompt Engineering',
      'Model Evaluation',
      'Data Pipeline Concepts',
    ],
  },
  {
    title: 'Technical',
    tags: ['Python (Basic)', 'SQL', 'API Design', 'Figma'],
  },
]

export const learningItems = [
  {
    type: 'Course',
    icon: 'school' as const,
    title: 'Deep Learning Specialization',
    description:
      'DeepLearning.AI via Coursera. Comprehensive foundational understanding of neural networks, structuring ML projects, and sequence models.',
    cta: 'View Certificate',
  },
  {
    type: 'Side Project',
    icon: 'code' as const,
    title: 'AI-Powered Journal',
    description:
      'A personal web app exploring the OpenAI API to analyze daily journal entries and generate weekly mood and theme summaries.',
    cta: 'Read Case Study',
  },
]
