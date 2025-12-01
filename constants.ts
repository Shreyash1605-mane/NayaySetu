
import { Advocate, Case } from './types';

export const MOCK_ADVOCATES: Advocate[] = [
  {
    id: '1',
    name: 'Adv. Rajesh Kumar',
    specialization: 'Criminal Law & Constitutional Law',
    experience: 15,
    imageUrl: 'https://picsum.photos/200/200?random=1',
    rating: 4.8,
    barCouncilId: 'BCI/DEL/1234/2008'
  },
  {
    id: '2',
    name: 'Adv. Priya Sharma',
    specialization: 'Corporate Law & Intellectual Property',
    experience: 10,
    imageUrl: 'https://picsum.photos/200/200?random=2',
    rating: 4.9,
    barCouncilId: 'BCI/MUM/5678/2013'
  },
  {
    id: '3',
    name: 'Adv. Vikram Singh',
    specialization: 'Family Law & Civil Litigation',
    experience: 22,
    imageUrl: 'https://picsum.photos/200/200?random=3',
    rating: 4.7,
    barCouncilId: 'BCI/KAR/9012/2001'
  },
  {
    id: '4',
    name: 'Adv. Anjali Desai',
    specialization: 'Cyber Law & Data Privacy',
    experience: 8,
    imageUrl: 'https://picsum.photos/200/200?random=4',
    rating: 4.6,
    barCouncilId: 'BCI/GUJ/3456/2015'
  }
];

export const MOCK_CASES: Case[] = [
  {
    id: 'CASE-2024-001',
    title: 'Sharma vs. State of Delhi',
    type: 'Criminal Appeal',
    status: 'Hearing Scheduled',
    lastUpdate: '2024-05-20',
    nextHearing: '2024-06-15'
  },
  {
    id: 'CASE-2024-045',
    title: 'TechCorp Merger Filing',
    type: 'Corporate Compliance',
    status: 'Pending Advocate Review',
    lastUpdate: '2024-05-22'
  },
  {
    id: 'CASE-2024-089',
    title: 'Property Dispute: Plot 45B',
    type: 'Civil Litigation',
    status: 'Filed in Court',
    lastUpdate: '2024-05-24'
  }
];

export const CONSTITUTION_SNIPPETS = [
  "Article 14: Equality before law.",
  "Article 19: Protection of certain rights regarding freedom of speech, etc.",
  "Article 21: Protection of life and personal liberty.",
  "Article 32: Remedies for enforcement of rights conferred by this Part."
];
