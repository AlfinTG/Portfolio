/**
 * Alfin Tom George — portfolio content.
 * Every fact here comes from Alfin's own notes (Dec 2026) and resume.
 */

export const profile = {
  name: 'Alfin Tom George',
  shortName: 'Alfin',
  role: 'B.Tech CSE student · writer · builder',
  location: 'Indore, India',
  email: 'alfintomgeorge10747@gmail.com',
  phone: '8085936133',
  phoneHref: 'tel:+918085936133',
  links: {
    github: 'https://github.com/AlfinTG',
    linkedin: 'https://www.linkedin.com/in/alfin-tom-george',
  },
  lines: ['First author · RAMSITA-2026', '9 projects on GitHub', 'Client sites for 3 Indore businesses'],
  now: [
    { label: 'HACKxCRAFT Round 2', note: '20–21 Dec 2026 · LNCT Bhopal' },
    { label: 'SIFT & HotelPro are live', note: 'Both apps are online' },
    { label: 'Pitch sites for Indore', note: 'Three local businesses' },
  ],
  stats: [
    { n: '9', label: 'projects built' },
    { n: '8', label: 'hackathons & events' },
    { n: '1', label: 'published paper' },
    { n: '3', label: 'client pitch sites' },
  ],
};

export const navItems = [
  { id: 'writing', label: 'Writing' },
  { id: 'work', label: 'Work' },
  { id: 'events', label: 'Events' },
  { id: 'journey', label: 'Journey' },
  { id: 'clients', label: 'Clients' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export type Tone =
  | 'mustard'
  | 'rust'
  | 'indigo'
  | 'teal'
  | 'plum'
  | 'coral'
  | 'mint'
  | 'lilac'
  | 'sky'
  | 'rose'
  | 'cream';

export type CategoryId = 'all' | 'writing' | 'civic' | 'product' | 'tools' | 'access';

export const categories: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'civic', label: 'Civic & social' },
  { id: 'product', label: 'Product & FinTech' },
  { id: 'tools', label: 'Dev & AI tools' },
  { id: 'access', label: 'Mobile & access' },
];

export type Project = {
  id: string;
  title: string;
  kind: string;
  category: Exclude<CategoryId, 'writing'>;
  blurb: string;
  facts: string[];
  tags: string[];
  repo: string;
  demo?: string;
  tone: Tone;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'hotspot-311',
    title: 'Hotspot 311',
    kind: 'Civic complaint platform',
    category: 'civic',
    blurb:
      'A civic-service workflow where complaints arrive with a photo and a location, get triaged with AI, and close with evidence.',
    facts: ['Placed 5th at SYNAPSE AI', 'Team Synapse AI · Problem Statement PS-06'],
    tags: ['Civic tech', 'AI-assisted triage', 'Team project'],
    repo: 'https://github.com/AlfinTG/Hotspot-311',
    tone: 'rust',
    featured: true,
  },
  {
    id: 'sift',
    title: 'SIFT',
    kind: 'FinTech scam-message analyzer',
    category: 'product',
    blurb:
      'A scam-message analyzer that flags fraud texts. It scores 99.28% accuracy on the UCI SMS spam dataset and ships with 104 tests.',
    facts: ['99.28% accuracy · UCI SMS spam dataset', '104 tests', 'Entered in HACKxCRAFT'],
    tags: ['FinTech', 'Scam detection', 'Hackathon build'],
    repo: 'https://github.com/AlfinTG/SIFT',
    demo: 'https://sift-64rl.onrender.com',
    tone: 'indigo',
    featured: true,
  },
  {
    id: 'hotelpro',
    title: 'HotelPro',
    kind: 'Hotel booking & management',
    category: 'product',
    blurb:
      'A full hotel booking and management product built on the MERN stack, from room booking to the admin side, with 89 tests.',
    facts: ['MERN stack', '89 tests', 'Live demo'],
    tags: ['Hotel tech', 'MERN', 'Web app'],
    repo: 'https://github.com/AlfinTG/HotelPro',
    demo: 'https://hotelpro-s7js.onrender.com',
    tone: 'mustard',
    featured: true,
  },
  {
    id: 'nivara',
    title: 'NIVARA',
    kind: 'Public grievance root-cause intelligence',
    category: 'civic',
    blurb:
      'A grievance analytics prototype that groups recurring complaints and surfaces likely service-delivery root causes, so repeat problems can turn into alerts and fixes.',
    facts: ['Groups recurring complaints', 'Surfaces likely root causes'],
    tags: ['GovTech', 'NLP', 'Analytics'],
    repo: 'https://github.com/AlfinTG/NIVARA',
    tone: 'teal',
    featured: true,
  },
  {
    id: 'codesentinel',
    title: 'CodeSentinel',
    kind: 'Evidence-led regression diagnosis',
    category: 'tools',
    blurb:
      'Connects GitHub changes with controlled test runs, keeps failure evidence traceable, and adds AI-assisted diagnosis without mixing it into the observed results.',
    facts: ['Controlled test runs', 'Evidence stays traceable'],
    tags: ['Developer tools', 'GitHub automation'],
    repo: 'https://github.com/AlfinTG/CodeSentinel',
    tone: 'plum',
  },
  {
    id: 'signaliq',
    title: 'SignalIQ',
    kind: 'Customer feedback intelligence',
    category: 'tools',
    blurb:
      'Imports customer comments, maps sentiment and themes, groups issues, and tracks recommended actions in one place.',
    facts: ['21 backend + 24 frontend tests passed'],
    tags: ['Customer analytics', 'Sentiment'],
    repo: 'https://github.com/AlfinTG/SignalIQ',
    tone: 'sky',
  },
  {
    id: 'dayvoice',
    title: 'DayVoice',
    kind: 'Voice-first Android diary',
    category: 'access',
    blurb:
      'Turns spoken reflections into editable diary entries in Kotlin, keeps the original transcription, and stores data locally with export options.',
    facts: ['Android · Kotlin', 'Local data, export options'],
    tags: ['Android', 'Privacy-focused'],
    repo: 'https://github.com/AlfinTG/DayVoice',
    tone: 'rose',
  },
  {
    id: 'savra',
    title: 'SAVRA',
    kind: 'Accessibility sound-alert app',
    category: 'access',
    blurb:
      'A browser prototype that listens for selected environmental sounds and sends visual and vibration alerts. An experimental accessibility build, not a certified safety device.',
    facts: ['Visual + vibration alerts', 'Progressive Web App'],
    tags: ['Accessibility', 'Prototype'],
    repo: 'https://github.com/AlfinTG/SAVRA',
    tone: 'cream',
  },
  {
    id: 'nexus-data-ai',
    title: 'Nexus Data AI',
    kind: 'EPC document intelligence',
    category: 'tools',
    blurb:
      'Searches project PDFs, returns source-linked answers, and supports compliance and risk review across EPC documentation.',
    facts: ['Source-linked answers', 'Compliance & risk review'],
    tags: ['Document AI', 'EPC'],
    repo: 'https://github.com/AlfinTG/Nexus-Data_Ai',
    tone: 'mint',
  },
];

export const moreProjects = [
  { name: 'CivicLens', note: 'Public-infrastructure reporting', repo: 'https://github.com/AlfinTG/CivicLens' },
  { name: 'CareerX', note: 'Career-path simulator', repo: 'https://github.com/AlfinTG/CareerX' },
  { name: 'ARGUS', note: 'Approval and compliance intelligence', repo: 'https://github.com/AlfinTG/ARGUS' },
  { name: 'Space-War', note: 'Python game', repo: 'https://github.com/AlfinTG/Space-War' },
  { name: 'KIT', note: 'Voice-first personal assistant', repo: 'https://github.com/AlfinTG/KIT' },
];

export type EventItem = {
  name: string;
  tag: string;
  detail: string;
  tone: Tone;
};

export const events: EventItem[] = [
  {
    name: 'SYNAPSE AI',
    tag: '5th place',
    detail: 'Hotspot 311 placed 5th at SYNAPSE AI with Team Synapse AI. Problem Statement PS-06.',
    tone: 'cream',
  },
  {
    name: 'HACKxCRAFT',
    tag: 'Round 2 · 20–21 Dec 2026',
    detail: 'Entered SIFT at LNCT Bhopal. Round 1 PDF is submitted; Round 2 runs on 20–21 December 2026.',
    tone: 'indigo',
  },
  {
    name: 'REALMS 2.0',
    tag: 'IND-03',
    detail: 'Worked on IND-03, an XR-based workforce training system.',
    tone: 'rust',
  },
  {
    name: 'ASIA Hackathon',
    tag: 'DevHarbour',
    detail: 'Took part through DevHarbour.',
    tone: 'teal',
  },
  {
    name: 'Smart India Hackathon',
    tag: 'Concept',
    detail: 'Worked on an AI-powered EPC Project Intelligence Platform problem concept.',
    tone: 'lilac',
  },
  {
    name: 'WhyCode.4u Hackathon',
    tag: 'Participant',
    detail: 'Built and competed at the WhyCode.4u Hackathon.',
    tone: 'rose',
  },
  {
    name: 'Build Battle',
    tag: 'Frontend Arena',
    detail: 'Took part in Build Battle, organised by Frontend Arena.',
    tone: 'sky',
  },
  {
    name: 'Qiskit Fall Fest 2026',
    tag: 'Essay competition',
    detail: 'Wrote a quantum machine learning essay for the Essay Competition. Team 515345-B1EHK7W.',
    tone: 'plum',
  },
];

export const chapters = [
  {
    when: '2025',
    title: 'Started B.Tech CSE',
    text: 'Acropolis Institute of Technology and Research, Indore. I am in second year now.',
    tone: 'mustard' as Tone,
  },
  {
    when: '6–7 Feb 2026',
    title: 'Presented my first paper',
    text: 'First author at RAMSITA-2026: “Renewable Energy Adoption: A Pathway to Global Sustainability.”',
    tone: 'mint' as Tone,
  },
  {
    when: '28 May 2026',
    title: 'The paper was published',
    text: 'It came out in the Atlantis Press proceedings, Advances in Intelligent Systems Research.',
    tone: 'sky' as Tone,
  },
  {
    when: '20–21 Dec 2026',
    title: 'HACKxCRAFT Round 2',
    text: 'Entered SIFT at LNCT Bhopal. The Round 1 PDF is submitted and Round 2 is next.',
    tone: 'indigo' as Tone,
  },
  {
    when: 'Along the way',
    title: 'Kept writing, building and showing up',
    text: 'Nine projects, eight hackathons and events, an article for YouThinkistan, and pitch sites for three Indore businesses.',
    tone: 'rust' as Tone,
  },
];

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
    meta: '85% · AITR with course material from EduPyramids / SINE, IIT Bombay · 18 November 2026',
  },
  { name: 'In-House C++ Programming Training', meta: 'Acropolis Institute of Technology and Research · June–July 2026' },
  { name: 'Outcome Based Education Awareness Programme', meta: 'Certificate of Completion' },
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

export const articles = [
  {
    outlet: 'YouThinkistan',
    title: 'When AI Knows the Answer, What Is the Teacher Still For',
    href: 'https://youthisthanfoundation.org/post/when-ai-knows-the-answer-what-is-the-teacher-still-for',
    note: 'Article',
  },
  {
    outlet: 'Qiskit Fall Fest 2026',
    title: 'Quantum machine learning essay',
    note: 'Essay Competition entry · Team 515345-B1EHK7W',
  },
];

export const clientWork: { name: string; note: string; url: string; tone: Tone }[] = [
  {
    name: 'Mangosteen Cafe',
    note: 'Pitch site · Indore',
    url: 'https://mangosteen-cafe-wgn1bf.freebuff.site',
    tone: 'rust',
  },
  {
    name: 'Eminent Dental Clinic',
    note: 'Pitch site · Indore',
    url: 'https://eminent-dental-clinic-sdrgnm-preview.freebuff.site/',
    tone: 'mustard',
  },
  {
    name: 'Rediscover Aesthetics',
    note: 'Pitch site · Indore',
    url: 'https://rediscover-aesthetics-3b1jnn-preview.freebuff.site/',
    tone: 'teal',
  },
];

export const services = [
  {
    title: 'Writing & Editing',
    lead: 'I take dense material and make it readable without losing what matters.',
    items: ['Research-based writing', 'Report preparation', 'Presentation content', 'Structured explanations'],
    tone: 'mustard' as Tone,
  },
  {
    title: 'Documentation',
    lead: 'Clear records of what a project does, how it works, and how to use it.',
    items: ['Technical and academic docs', 'Step-by-step explanations', 'Learning notes', 'Attention to detail'],
    tone: 'teal' as Tone,
  },
  {
    title: 'Teaching Support',
    lead: 'Patient, beginner-friendly help with programming basics and problem solving.',
    items: ['Beginner-level programming', 'Preparing learning notes', 'Step-by-step problem solving', 'Peer-learning support'],
    tone: 'rust' as Tone,
  },
  {
    title: 'Research Help',
    lead: 'Reading, summarising, and structuring research into something people can follow.',
    items: ['Research assistance', 'Summarising complex topics', 'Structuring reports', 'Presentation support'],
    tone: 'indigo' as Tone,
  },
  {
    title: 'Entry-Level Tech Support',
    lead: 'Hands-on help across civic tech, accessibility, productivity, and AI-enabled workflows.',
    items: ['C++ and Python fundamentals', 'Data structures and algorithms', 'AI-assisted workflows', 'Basic full-stack builds'],
    tone: 'plum' as Tone,
  },
];

export const tools = ['Git & GitHub', 'VS Code', 'Notion', 'Canva', 'Microsoft PowerPoint', 'Google AI Studio'];

export const contactKeys = [
  { key: 'E', label: 'Email', value: 'alfintomgeorge10747@gmail.com', href: 'mailto:alfintomgeorge10747@gmail.com' },
  { key: 'P', label: 'Phone', value: '8085936133', href: 'tel:+918085936133' },
  { key: 'G', label: 'GitHub', value: 'github.com/AlfinTG', href: 'https://github.com/AlfinTG', external: true },
  { key: 'L', label: 'LinkedIn', value: 'alfin-tom-george', href: 'https://www.linkedin.com/in/alfin-tom-george', external: true },
];
