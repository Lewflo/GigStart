// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'USER' | 'ADMIN';
  createdAt: Date;
  profile?: UserProfile;
}

export interface UserProfile {
  headline: string;
  bio: string;
  status: 'open_to_work' | 'open_to_collaborate' | 'not_looking' | 'employed';
  location: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  socialLinks: SocialLinks;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
}

export interface SocialLinks {
  linkedin?: string;
  github?: string;
  portfolio?: string;
  twitter?: string;
}

// Module Types
export interface SkillModule {
  id: string;
  slug: string;
  title: string;
  category: ModuleCategory;
  description: string;
  shortDescription: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // in minutes
  taskPrompt: string;
  instructions: string[];
  constraints: string[];
  rubric: Rubric;
  passingScore: number;
  image?: string;
  icon: string;
  color: string;
}

export type ModuleCategory = 
  | 'copywriting'
  | 'customer_support'
  | 'data_entry'
  | 'content_writing'
  | 'social_media'
  | 'email_marketing'
  | 'research'
  | 'translation'
  | 'graphic_design'
  | 'web_development';

export interface Rubric {
  criteria: Criterion[];
  totalPoints: number;
}

export interface Criterion {
  id: string;
  name: string;
  description: string;
  maxPoints: number;
  weight: number;
  checkpoints: Checkpoint[];
}

export interface Checkpoint {
  id: string;
  description: string;
  points: number;
}

// Submission Types
export interface Submission {
  id: string;
  userId: string;
  moduleId: string;
  module?: SkillModule;
  answerText: string;
  score: number;
  passed: boolean;
  criteriaScores: CriteriaScore[];
  feedback: Feedback;
  submittedAt: Date;
  timeSpent: number; // in seconds
}

export interface CriteriaScore {
  criterionId: string;
  criterionName: string;
  score: number;
  maxPoints: number;
  feedback: string;
}

export interface Feedback {
  summary: string;
  strengths: string[];
  improvements: string[];
  detailedSuggestions: string[];
  nextSteps: string[];
}

// Gig Types
export interface Gig {
  id: string;
  title: string;
  description: string;
  category: ModuleCategory;
  requirements: string[];
  requiredModules: string[];
  budget: string;
  duration: string;
  difficulty: 'easy' | 'medium' | 'hard';
  status: 'locked' | 'unlocked' | 'applied' | 'completed';
  clientName: string;
  postedAt: Date;
}

// Badge Types
export interface Badge {
  id: string;
  userId: string;
  moduleId: string;
  moduleTitle: string;
  earnedAt: Date;
  score: number;
  icon: string;
  color: string;
}

// Theme Types
export type ThemeMode = 'light' | 'dark' | 'system';

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  name: string;
  confirmPassword: string;
}

// Stats Types
export interface UserStats {
  totalSubmissions: number;
  passedSubmissions: number;
  averageScore: number;
  totalBadges: number;
  unlockedGigs: number;
  streakDays: number;
  rank: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'badge_earned' | 'gig_unlocked' | 'submission_graded' | 'milestone';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}
