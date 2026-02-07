// Core type definitions for INFO MED medical knowledge portal

export interface Specialization {
  id: string;
  namePL: string;
  nameEN: string;
  description: string;
  articleCount: number;
  subscribed: boolean;
  featuredTopic: string;
  colors: {
    primary: string;
    secondary: string;
    light: string;
    gradient: string;
  };
  stats: {
    articles: number;
    reports: number;
    cases: number;
  };
}

export type ContentType = 'article' | 'ai-report' | 'clinical-case';
export type EvidenceLevel = 'A' | 'B' | 'C' | 'D';

export interface MedicalContent {
  id: string;
  title: string;
  specializationId: string;
  type: ContentType;
  summary: string;
  publicationDate: string;
  source: string;
  isPremium: boolean;
  evidenceLevel?: EvidenceLevel;
  author?: string;
  patron?: string;
  readingTime?: string;
  imageUrl?: string;
}

export interface Expert {
  id: string;
  name: string;
  title: string;
  specializations: string[];
  credentials: string;
  photoUrl: string;
  institution: string;
}

export type Difficulty = 'basic' | 'intermediate' | 'advanced' | 'expert';

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  points: number;
}

export interface ClinicalCase {
  id: string;
  title: string;
  specializationId: string;
  difficulty: Difficulty;
  scenario: string;
  patientData: Record<string, any>;
  questions: Question[];
  estimatedTime: string;
}

export interface QuizState {
  currentQuestion: number;
  answers: number[];
  score: number;
  isComplete: boolean;
  startTime: number;
  endTime?: number;
}

export interface UserPreferences {
  emailNotifications: boolean;
  pushNotifications: boolean;
  inAppNotifications: boolean;
  notificationFrequency: 'immediate' | 'daily' | 'weekly';
}

export interface UserSubscription {
  specializationId: string;
  subscribed: boolean;
  notificationTypes: string[];
}

export type TagCategory = 'urgent' | 'analysis' | 'standard' | 'research' | 'review';

export interface Tag {
  label: string;
  category: TagCategory;
}
