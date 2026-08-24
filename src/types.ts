export interface EntrepreneurProfile {
  name: string;
  businessName: string;
  businessType: string;
  sector: string;
  location: string;
  state: string;
  areaType: 'Rural' | 'Urban' | 'Semi-Urban';
  businessStage: 'Idea' | 'New (0-2 yrs)' | 'Existing';
  investment: number;
  employees: number;
  annualTurnover: number;
  socialCategory: 'General' | 'OBC' | 'SC' | 'ST' | 'Minority';
  gender: 'Female' | 'Male' | 'Other';
  specialCategory?: string[];
}

export interface SchemeEligibilityRule {
  id: string;
  title: string;
  description: string;
  isSatisfied: boolean;
  userValue: string;
  requiredValue: string;
  weight: number;
}

export interface SchemeDocument {
  id: string;
  name: string;
  description: string;
  isUploaded: boolean;
  status: 'verified' | 'missing' | 'in_review';
  authority: string;
  helpLink?: string;
  critical: boolean;
}

export interface Scheme {
  id: string;
  code: string;
  name: string;
  fullName: string;
  ministry: string;
  badge: string;
  matchScore: number;
  benefitType: 'Subsidy' | 'Loan with Subsidy' | 'Collateral-Free Loan' | 'Grant';
  financialBenefit: string;
  maxSubsidy: string;
  interestRate?: string;
  description: string;
  tagline: string;
  rules: SchemeEligibilityRule[];
  documents: SchemeDocument[];
  applicationRoadmap: {
    stepNumber: number;
    title: string;
    description: string;
    estimatedDays: string;
    portalName: string;
    portalUrl?: string;
  }[];
}

export interface SceneDefinition {
  id: number;
  title: string;
  subtitle: string;
  startTime: number;
  endTime: number;
  duration: number;
  voiceoverScript: string;
  onScreenTexts: string[];
  cameraAngle: 'wide' | 'laptop-screen' | 'split-screen' | 'closeup' | 'hud-scan';
  uiState: {
    activeTab?: string;
    progressPercent?: number;
    highlightedCard?: string;
    activeModal?: string;
    matchingStep?: number;
    documentAlert?: boolean;
    readinessScore?: number;
  };
}

export type AppMode = 'video_demo' | 'live_interactive';
