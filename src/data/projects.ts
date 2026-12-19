import type { Tone, CategoryId } from './portfolio';

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption?: string;
};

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
  screenshots?: ProjectScreenshot[];
};

export const projects: Project[] = [
  {
    id: 'hotspot-311',
    title: 'Hotspot 311',
    kind: 'Civic complaint platform',
    category: 'civic',
    blurb:
      'A civic-service workflow where complaints arrive with a photo and a location, get triaged with AI, and close with evidence.',
    facts: ['136 tests pass', 'Top 5 at SYNAPSE AI (no prize)', 'Team Synapse AI · PS-06'],
    tags: ['Civic tech', 'AI-assisted triage', 'Team project'],
    repo: 'https://github.com/AlfinTG/Hotspot-311',
    screenshots: [
      { src: '/projects/hotspot311-home.jpg', alt: 'Hotspot 311 home page screenshot', caption: 'Live home page' },
    ],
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
    facts: ['99.28% accuracy · UCI SMS spam', '104 tests · 94% coverage', 'Live with Postgres'],
    tags: ['FinTech', 'Scam detection', 'Hackathon build'],
    repo: 'https://github.com/AlfinTG/SIFT',
    demo: 'https://sift-64rl.onrender.com',
    screenshots: [
      { src: '/projects/sift-home.jpg', alt: 'SIFT home page screenshot', caption: 'Live home page' },
      { src: '/projects/sift-result.jpg', alt: 'SIFT message check page screenshot', caption: 'Message check page' },
      { src: '/projects/sift-pricing.jpg', alt: 'SIFT pricing page screenshot', caption: 'Pricing page' },
    ],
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
    facts: ['89 tests', '11 hotels · 48 rooms', '2,673 demo bookings'],
    tags: ['Hotel tech', 'MERN', 'Web app'],
    repo: 'https://github.com/AlfinTG/HotelPro',
    demo: 'https://hotelpro-s7js.onrender.com',
    screenshots: [
      { src: '/projects/hotelpro-home.jpg', alt: 'HotelPro guest home page screenshot', caption: 'Live guest home page' },
      { src: '/projects/hotelpro-desk.jpg', alt: 'HotelPro staff front desk screenshot', caption: 'Staff front desk' },
      { src: '/projects/hotelpro-hotels.jpg', alt: 'HotelPro hotel list page screenshot', caption: 'Hotel list page' },
    ],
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
    demo: 'https://nivara-sigma-two.vercel.app',
    screenshots: [
      { src: '/projects/nivara-home.jpg', alt: 'NIVARA sign-in page screenshot', caption: 'Sign-in screen (synthetic demo accounts)' },
    ],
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
    demo: 'https://signal-iq-hazel.vercel.app',
    screenshots: [
      { src: '/projects/signaliq-home.jpg', alt: 'SignalIQ sign-in page screenshot', caption: 'Sign-in screen' },
    ],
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
    screenshots: [
      { src: '/projects/savra-command.jpg', alt: 'SAVRA Command Center prototype screenshot', caption: 'Prototype Command Center' },
      { src: '/projects/savra-alert.jpg', alt: 'SAVRA alert view prototype screenshot', caption: 'Alert view' },
    ],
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
    screenshots: [
      { src: '/projects/nexus-data-ai.jpg', alt: 'Nexus Data AI prototype page screenshot', caption: 'Prototype preview' },
    ],
    tone: 'mint',
  },
];

export type MoreProject = {
  id: string;
  name: string;
  note: string;
  repo: string;
  screenshots?: ProjectScreenshot[];
};

export const moreProjects: MoreProject[] = [
  {
    id: 'civiclens', name: 'CivicLens', note: 'Public-infrastructure reporting', repo: 'https://github.com/AlfinTG/CivicLens',
    screenshots: [
      { src: '/projects/civiclens-preview.jpg', alt: 'CivicLens reporting page screenshot', caption: 'Prototype preview' },
    ],
  },
  {
    id: 'careerx', name: 'CareerX', note: 'Career-path simulator', repo: 'https://github.com/AlfinTG/CareerX',
    screenshots: [
      { src: '/projects/careerx-landing.jpg', alt: 'CareerX landing page screenshot', caption: 'Landing page' },
      { src: '/projects/careerx-results.jpg', alt: 'CareerX results page screenshot', caption: 'Results page' },
    ],
  },
  {
    id: 'argus', name: 'ARGUS', note: 'Approval and compliance intelligence', repo: 'https://github.com/AlfinTG/ARGUS',
    screenshots: [
      { src: '/projects/argus.jpg', alt: 'ARGUS prototype preview screenshot', caption: 'Prototype preview' },
    ],
  },
  {
    id: 'space-war', name: 'Space-War', note: 'Python game', repo: 'https://github.com/AlfinTG/Space-War',
    screenshots: [
      { src: '/projects/spacewar-preview.jpg', alt: 'Space-War game preview screenshot', caption: 'Game preview' },
    ],
  },
  {
    id: 'kit', name: 'KIT', note: 'Voice-first personal assistant', repo: 'https://github.com/AlfinTG/KIT',
    screenshots: [
      { src: '/projects/kit-activity.jpg', alt: 'KIT phone screen showing the activity view', caption: 'Phone screen · Activity' },
      { src: '/projects/kit-money.jpg', alt: 'KIT phone screen showing the money view', caption: 'Phone screen · Money' },
    ],
  },
];
