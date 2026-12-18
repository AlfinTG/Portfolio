/**
 * Portfolio data for Alfin Tom George.
 * Source: resume dated 18 Dec 2026. No invented facts, metrics or links.
 */

export const profile = {
  name: 'Alfin Tom George',
  shortName: 'Alfin',
  role: 'B.Tech CSE Undergraduate',
  location: 'Indore, India',
  email: 'alfintomgeorge10747@gmail.com',
  phone: '8085936133',
  phoneHref: 'tel:+918085936133',
  links: {
    github: 'https://github.com/AlfinTG',
    linkedin: 'https://www.linkedin.com/in/alfin-tom-george',
    portfolio: 'https://github.com/AlfinTG/Portfolio',
  },
  currently: ['GATE 2028 prep', 'CS50', 'building projects'],
};

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'research', label: 'Research' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export type CategoryId = 'all' | 'civic' | 'devtools' | 'data' | 'mobile';

export const categories: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'civic', label: 'Civic & GovTech' },
  { id: 'devtools', label: 'Developer tools' },
  { id: 'data', label: 'Data & AI' },
  { id: 'mobile', label: 'Mobile & Access' },
];

export type Motif = 'map' | 'nodes' | 'diff' | 'bars' | 'wave' | 'pulse' | 'docs';

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  tags: string[];
  summary: string;
  detail: string;
  points: string[];
  repo: string;
  demo?: string;
  motif: Motif;
  flow: string[];
};

export const projects: Project[] = [
  {
    id: 'hotspot-311',
    title: 'Hotspot 311',
    subtitle: 'Civic Service and Complaint Resolution Platform',
    category: 'civic',
    tags: ['Civic tech', 'AI-assisted triage', 'Team project'],
    summary:
      'A civic-service workflow for photo- and location-based complaint reporting, AI-assisted issue triage, and evidence-backed closure.',
    detail:
      'Team Synapse AI · Problem Statement PS-06 · Collaborative project. Worked as part of a team developing a civic-service workflow for photo- and location-based complaint reporting, AI-assisted issue triage, case ownership, officer resolution, and evidence-backed closure. The project emphasises clear communication between citizens and municipal teams.',
    points: [
      'Photo- and location-based complaint reporting',
      'AI-assisted issue triage',
      'Case ownership and officer resolution',
      'Evidence-backed closure',
      'Clear communication between citizens and municipal teams',
    ],
    repo: 'https://github.com/AlfinTG/Hotspot-311',
    motif: 'map',
    flow: [
      'A complaint arrives with a photo and a location.',
      'AI-assisted triage sends it to the right desk.',
      'One officer owns the case, and it closes with evidence.',
    ],
  },
  {
    id: 'nivara',
    title: 'NIVARA',
    subtitle: 'Public Grievance Root-Cause Intelligence',
    category: 'civic',
    tags: ['GovTech', 'NLP', 'Analytics'],
    summary:
      'A grievance analytics prototype that groups recurring complaints and surfaces likely service-delivery root causes.',
    detail:
      'GovTech / NLP / analytics. Developed a grievance analytics prototype that groups recurring complaints, surfaces likely service-delivery root causes, identifies repeat patterns, and supports alerts and preventive interventions. Demo and evaluation data are treated as prototype evidence, not as verified government-service outcomes.',
    points: [
      'Groups recurring complaints',
      'Surfaces likely service-delivery root causes',
      'Identifies repeat patterns',
      'Supports alerts and preventive interventions',
      'Prototype evidence, not verified government-service outcomes',
    ],
    repo: 'https://github.com/AlfinTG/NIVARA',
    demo: 'https://nivara-sigma-two.vercel.app',
    motif: 'nodes',
    flow: [
      'Recurring complaints are grouped together.',
      'Likely service-delivery root causes rise to the surface.',
      'Repeat patterns become alerts and preventive action.',
    ],
  },
  {
    id: 'codesentinel',
    title: 'CodeSentinel',
    subtitle: 'Evidence-Led Regression Diagnosis',
    category: 'devtools',
    tags: ['Developer tools', 'GitHub automation', 'Testing'],
    summary:
      'A workflow that connects GitHub changes with controlled test execution, traceable failure evidence, and AI-assisted diagnosis.',
    detail:
      'Developer tools / GitHub automation. Built a workflow connecting GitHub changes with controlled test execution, traceable failure evidence, and AI-assisted diagnosis. The design keeps observed test results separate from model-generated explanations.',
    points: [
      'Connects GitHub changes with controlled test execution',
      'Keeps failure evidence traceable',
      'Adds AI-assisted diagnosis',
      'Keeps observed test results separate from model-generated explanations',
    ],
    repo: 'https://github.com/AlfinTG/CodeSentinel',
    motif: 'diff',
    flow: [
      'A GitHub change triggers controlled test runs.',
      'Every failure keeps its evidence traceable.',
      'AI-assisted diagnosis sits beside the observed results, never mixed in.',
    ],
  },
  {
    id: 'signaliq',
    title: 'SignalIQ',
    subtitle: 'Customer Feedback Intelligence Platform',
    category: 'data',
    tags: ['Customer analytics', 'Sentiment', 'Web app'],
    summary:
      'A feedback-analysis app for importing comments, exploring sentiment and themes, and tracking recommended actions.',
    detail:
      'Customer analytics. Developed a feedback-analysis application for importing comments, exploring sentiment and themes, grouping issues, prioritising customer problems, and tracking recommended actions. The documented local quality run included 21 passing backend tests and 24 passing frontend tests.',
    points: [
      'Imports customer comments',
      'Explores sentiment and themes',
      'Groups issues and prioritises customer problems',
      'Tracks recommended actions',
      'Documented local quality run: 21 passing backend tests and 24 passing frontend tests',
    ],
    repo: 'https://github.com/AlfinTG/SignalIQ',
    demo: 'https://signal-iq-hazel.vercel.app',
    motif: 'bars',
    flow: [
      'Customer comments are imported and read.',
      'Sentiment and themes are mapped; issues are grouped.',
      'Recommended actions are tracked to the end.',
    ],
  },
  {
    id: 'dayvoice',
    title: 'DayVoice',
    subtitle: 'Voice-First Android Diary',
    category: 'mobile',
    tags: ['Android', 'Kotlin', 'Privacy-focused'],
    summary:
      'A voice-first journaling app that turns spoken reflections into editable diary entries and keeps the original transcription.',
    detail:
      'Android / Kotlin / privacy-focused writing experience. Designed and built a voice-first journaling app concept that turns spoken reflections into editable diary entries, supports optional writing assistance, and retains the original transcription. The project includes local data protection and export-oriented features.',
    points: [
      'Turns spoken reflections into editable diary entries',
      'Optional writing assistance',
      'Retains the original transcription',
      'Local data protection',
      'Export-oriented features',
    ],
    repo: 'https://github.com/AlfinTG/DayVoice',
    motif: 'wave',
    flow: [
      'A spoken thought becomes an editable diary entry.',
      'Writing help is optional; the original words are kept.',
      'Data stays local, with export options.',
    ],
  },
  {
    id: 'savra',
    title: 'SAVRA',
    subtitle: 'Accessibility-Focused Sound Alert System',
    category: 'mobile',
    tags: ['Progressive Web App', 'Accessibility', 'Prototype'],
    summary:
      'A browser-based prototype that recognises selected environmental sounds and sends visual and vibration alerts.',
    detail:
      'Progressive Web App / accessibility prototype. Developed an experimental browser-based application that recognises selected environmental sounds and communicates alerts through visual and vibration-based feedback. The project explores accessible, multimodal interaction; it is not intended as a certified safety device.',
    points: [
      'Recognises selected environmental sounds in the browser',
      'Visual alert feedback',
      'Vibration-based feedback',
      'Explores accessible, multimodal interaction',
      'Experimental prototype, not a certified safety device',
    ],
    repo: 'https://github.com/AlfinTG/SAVRA',
    motif: 'pulse',
    flow: [
      'The browser listens for selected environmental sounds.',
      'A recognised sound sends a visual and a vibration alert.',
      'An experimental accessibility prototype, not a certified safety device.',
    ],
  },
  {
    id: 'nexus-data-ai',
    title: 'Nexus Data AI',
    subtitle: 'EPC Document Intelligence',
    category: 'data',
    tags: ['AI-assisted workflows', 'Document search', 'EPC'],
    summary:
      'An engineering-document prototype for searching project PDFs and retrieving source-linked information.',
    detail:
      'AI-assisted document workflows. Built an engineering-document intelligence prototype for searching project PDFs, retrieving source-linked information, and supporting compliance and risk review across EPC documentation.',
    points: [
      'Searches project PDFs',
      'Retrieves source-linked information',
      'Supports compliance review',
      'Supports risk review across EPC documentation',
    ],
    repo: 'https://github.com/AlfinTG/Nexus-Data_Ai',
    motif: 'docs',
    flow: [
      'Project PDFs are searched with a plain question.',
      'Answers come back tied to their sources.',
      'Built for compliance and risk review across EPC documentation.',
    ],
  },
];

export const moreProjects = [
  { name: 'CivicLens', note: 'Public-infrastructure reporting', repo: 'https://github.com/AlfinTG/CivicLens' },
  { name: 'CareerX', note: 'Career-path simulator', repo: 'https://github.com/AlfinTG/CareerX' },
  { name: 'ARGUS', note: 'Approval and compliance intelligence', repo: 'https://github.com/AlfinTG/ARGUS' },
  { name: 'SIFT', note: 'Scam-message analysis', repo: 'https://github.com/AlfinTG/SIFT' },
  { name: 'HotelPro', note: 'Hotel booking and management', repo: 'https://github.com/AlfinTG/HotelPro' },
  { name: 'Space-War', note: 'Python game', repo: 'https://github.com/AlfinTG/Space-War' },
  { name: 'KIT', note: 'Voice-first personal assistant', repo: 'https://github.com/AlfinTG/KIT' },
];

export type Lane = {
  id: string;
  index: string;
  title: string;
  lead: string;
  items: string[];
  tools?: string[];
};

export const lanes: Lane[] = [
  {
    id: 'writing',
    index: '01',
    title: 'Writing & Editing',
    lead: 'I take dense material and make it readable without losing what matters.',
    items: [
      'Research-based writing',
      'Technical documentation',
      'Report preparation',
      'Presentation content',
      'Structured explanations',
      'Summarising complex topics',
    ],
  },
  {
    id: 'documentation',
    index: '02',
    title: 'Documentation',
    lead: 'Clear records of what a project does, how it works, and how to use it.',
    items: [
      'Technical and academic documentation',
      'Report preparation',
      'Step-by-step explanations',
      'Learning notes',
      'Presentation and content support',
      'Attention to detail',
    ],
  },
  {
    id: 'teaching',
    index: '03',
    title: 'Teaching Support',
    lead: 'Patient, beginner-friendly help with programming basics and problem solving.',
    items: [
      'Explaining beginner-level programming concepts',
      'Preparing learning notes',
      'Step-by-step problem solving',
      'Peer-learning support',
      'Beginner-level tutoring and teaching assistance',
    ],
  },
  {
    id: 'development',
    index: '04',
    title: 'Project Development',
    lead: 'Hands-on builds across civic technology, accessibility, productivity, and AI-enabled workflows.',
    items: [
      'C++ and Python',
      'Programming fundamentals',
      'Data structures and algorithms',
      'AI-assisted workflows',
      'Basic full-stack project development',
    ],
    tools: ['Git & GitHub', 'VS Code', 'Notion', 'Canva', 'Microsoft PowerPoint', 'Google AI Studio'],
  },
];

export const rolesOfInterest = [
  'Content writing and editing',
  'Technical / academic documentation',
  'Beginner-level tutoring and teaching assistance',
  'Research assistance',
  'Presentation and content support',
  'Entry-level technology and project support',
];

export const research = {
  role: 'First Author',
  title: 'Renewable Energy Adoption: A Pathway to Global Sustainability',
  conference:
    '2nd International Conference on Recent Advancement and Modernization in Sustainable Intelligent Technologies & Applications (RAMSITA-2026)',
  presented: '6–7 February 2026',
  published: '28 May 2026',
  proceedings: 'Advances in Intelligent Systems Research',
  recognition: 'Certificate of Recognition',
  paperUrl: 'https://www.atlantis-press.com/proceedings/ramsita-26/126024641',
};

export const education = {
  degree: 'Bachelor of Technology (B.Tech) — Computer Science and Engineering',
  school: 'Acropolis Institute of Technology and Research',
  place: 'Indore, Madhya Pradesh',
  period: '2025 – Present',
  year: 'Second Year',
};

export const certifications = [
  { name: 'NPTEL Elite — Data Structures and Algorithms Design', meta: '71% · July–October 2026' },
  { name: 'NPTEL Elite — Programming in Modern C++', meta: '66% · July–October 2026' },
  {
    name: 'Advanced C++ Training',
    meta: '85% · Acropolis Institute of Technology and Research, with course material from EduPyramids / SINE, IIT Bombay · 18 November 2026',
  },
  { name: 'In-House C++ Programming Training', meta: 'Acropolis Institute of Technology and Research · June–July 2026' },
  { name: 'Outcome Based Education Awareness Programme', meta: 'Certificate of Completion' },
];

export const hackathons = [
  { name: 'WhyCode.4u Hackathon', meta: 'Certificate of Participation' },
  { name: 'Build Battle', meta: 'Certificate of Participation · organised by Frontend Arena' },
  { name: 'Smart India Hackathon (SIH)', meta: 'Worked on an AI-powered EPC Project Intelligence Platform problem concept' },
  { name: 'Qiskit Fall Fest 2026 Essay Competition', meta: 'Certificate of Participation · Team 515345-B1EHK7W' },
];
