// Plant-related types
export interface Plant {
  id: string;
  name: string;
  species: string;
  confidence: number;
  photos: string[];
  addedDate: Date;
  lightScore: number;
  potSize: string;
  soil: string;
  drainage: boolean;
  lastWatering: Date;
  humidity?: number;
  ageSinceRepot: number;
  fertilizerUse: string;
  waterSource: 'tap' | 'distilled';
  healthStatus: 'stable' | 'declining' | 'recovering';
  placementScore: number;
  nextWateringDays: number;
}

// Triage-related types
export interface TriageSymptom {
  id: string;
  name: string;
  selected: boolean;
}

export interface TriagePhoto {
  type: 'whole' | 'leaf-close' | 'stem-crown' | 'roots';
  uri: string;
  completed: boolean;
}

export interface TriageAssessment {
  id: string;
  plantId: string;
  date: Date;
  photos: TriagePhoto[];
  symptoms: TriageSymptom[];
  confidence: number;
  outcome: 'saveable' | 'borderline' | 'unlikely';
  rootCauses: string[];
  assessmentEvidence: string[];
}

// Rescue Plan types
export interface RescueStep {
  id: string;
  day: number;
  title: string;
  description: string;
  tools?: string[];
  reason: string;
  completed: boolean;
  dueDate: Date;
}

export interface RescuePlan {
  id: string;
  triageId: string;
  plantId: string;
  steps: RescueStep[];
  planType: 'conservative' | 'advanced';
  createdDate: Date;
  progress: number;
}

// Navigation types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Welcome: undefined;
  Onboarding: undefined;
  OnboardingComplete: undefined;
};

export type AppStackParamList = {
  MainTabs: undefined;
  AddPlant: undefined;
  PlantDetail: { plantId: string };
  Triage: { plantId?: string };
  RescuePlan: { planId: string };
};

export type MainTabParamList = {
  Home: undefined;
  Plants: undefined;
  Settings: undefined;
};

// Context/Form types
export interface PlantContext {
  potSize: string;
  soil: string;
  drainage: boolean;
  lastWatering: Date;
  humidity?: number;
  ageSinceRepot: number;
  fertilizerUse: string;
  waterSource: 'tap' | 'distilled';
}

// Pest and toxicity types
export interface ToxicityInfo {
  isPoisonous: boolean;
  toxicTo: string[];
  severity: 'mild' | 'moderate' | 'severe';
  symptoms: string[];
}

export interface PestAlert {
  id: string;
  pestType: string;
  location: string;
  severity: 'low' | 'medium' | 'high';
  date: Date;
  description: string;
}
