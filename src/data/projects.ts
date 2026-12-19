import type { Tone, CategoryId } from './portfolio';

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
];

export const moreProjects = [
  { id: 'civiclens', name: 'CivicLens', note: 'Public-infrastructure reporting', repo: 'https://github.com/AlfinTG/CivicLens' },
];
