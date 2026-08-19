export type ActiveView = 
  | 'board'
  | 'hero' 
  | 'assistant' 
  | 'assessment' 
  | 'financial' 
  | 'facility' 
  | 'tracking' 
  | 'analyzer' 
  | 'dashboard' 
  | 'admin'
  | 'showcase';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  time: string;
  riskIndicator?: 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';
  recommendedAction?: string;
  actions?: { label: string; action: string; variant?: 'primary' | 'danger' | 'secondary' }[];
}

export interface SymptomOption {
  id: string;
  label: string;
  icon?: string;
}

export interface AssessmentState {
  step: number;
  profile: {
    age: number;
    gender: string;
    preExisting: string[];
  };
  selectedSymptoms: string[];
  duration: string;
  severity: number;
  context: string;
  completed: boolean;
  result?: {
    risk: 'Low' | 'Moderate' | 'High';
    summary: string;
    possibleCauses: string[];
    recommendedSpecialist: string;
  };
}

export interface FinancialProgram {
  id: string;
  name: string;
  matchScore: number;
  matchStatus: 'Potentially Eligible' | 'Likely Eligible' | 'Possibly Eligible' | 'More Information Required';
  coverageAmount: string;
  category: string;
  description: string;
  requirements: string[];
}

export interface UserProfile {
  name: string;
  location: string;
  age: number;
  householdSize: number;
  incomeRange: string;
  incomeValue: number;
  employmentStatus: string;
  insuranceStatus: string;
}

export interface HealthcareFacility {
  id: string;
  name: string;
  type: string;
  distance: string;
  rating: number;
  reviewsCount: number;
  isOpen247: boolean;
  address: string;
  phone: string;
  lat: number;
  lng: number;
  image: string;
  specialties: string[];
}

export interface ApplicationTimelineStep {
  stepNumber: number;
  title: string;
  date?: string;
  status: 'completed' | 'current' | 'pending';
}

export interface RequiredDocument {
  id: string;
  title: string;
  status: 'Verified' | 'Pending' | 'Rejected' | 'Required';
  fileName?: string;
}

export interface ApplicationData {
  id: string;
  programName: string;
  submittedOn: string;
  status: 'Under Review' | 'Documents Required' | 'Approved' | 'Rejected';
  progress: number;
  nextAction: string;
  notes: string;
  timeline: ApplicationTimelineStep[];
  documents: RequiredDocument[];
}

export interface ExtractedDocInfo {
  documentType: string;
  name: string;
  income: string;
  issueDate: string;
  issuingAuthority: string;
  confidence: number;
  verified: boolean;
}
