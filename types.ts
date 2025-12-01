
export enum ViewState {
  HOME = 'HOME',
  ADVOCATES = 'ADVOCATES',
  DASHBOARD = 'DASHBOARD',
  FILE_CASE = 'FILE_CASE',
  LOGIN = 'LOGIN'
}

export interface UserProfile {
  id: string;
  name: string;
  type: 'Client' | 'Advocate' | 'Judge';
  phone: string;
  email: string;
  role: UserRole;
  specialization?: string;
  experience?: number;
  barCouncilId?: string;
  imageUrl?: string;
  rating?: number;
}

export interface Advocate {
  id: string;
  name: string;
  specialization: string;
  experience: number;
  imageUrl: string;
  rating: number;
  barCouncilId: string;
}

export interface Case {
  id: string;
  title: string;
  type: string;
  status: 'Draft' | 'Pending Advocate Review' | 'Filed in Court' | 'Hearing Scheduled' | 'Verdict Declared';
  lastUpdate: string;
  nextHearing?: string;
  description?: string;
  plaintiffName?: string;
  defendantName?: string;
  phone?: string;
  documents?: string[];
  advocateId?: string; // The advocate assigned
  judgeId?: string; // The judge assigned
  verdict?: string; // Final judgment text
  judgeNotes?: string; // Internal notes or hearing details
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum UserRole {
  CLIENT = 'CLIENT',
  ADVOCATE = 'ADVOCATE',
  JUDGE = 'JUDGE'
}
