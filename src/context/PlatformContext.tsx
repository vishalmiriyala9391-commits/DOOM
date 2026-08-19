import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  ActiveView, 
  ChatMessage, 
  AssessmentState, 
  FinancialProgram, 
  UserProfile, 
  HealthcareFacility, 
  ApplicationData, 
  ExtractedDocInfo 
} from '../types';

interface PlatformContextType {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string) => void;
  isAiTyping: boolean;
  assessmentState: AssessmentState;
  setAssessmentState: React.Dispatch<React.SetStateAction<AssessmentState>>;
  updateAssessmentSymptoms: (symptoms: string[]) => void;
  financialPrograms: FinancialProgram[];
  isScanning: boolean;
  scanProgress: number;
  runMatchingScan: () => void;
  facilities: HealthcareFacility[];
  selectedFacility: HealthcareFacility | null;
  setSelectedFacility: (fac: HealthcareFacility | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  applicationData: ApplicationData;
  setApplicationData: React.Dispatch<React.SetStateAction<ApplicationData>>;
  extractedDoc: ExtractedDocInfo;
  setExtractedDoc: React.Dispatch<React.SetStateAction<ExtractedDocInfo>>;
  isAnalyzingDoc: boolean;
  docFile: File | null;
  analyzeDocument: (file?: File) => void;
  isEmergencyOpen: boolean;
  setIsEmergencyOpen: (open: boolean) => void;
  isApplyModalOpen: boolean;
  setIsApplyModalOpen: (open: boolean) => void;
  applyingProgram: FinancialProgram | null;
  setApplyingProgram: (program: FinancialProgram | null) => void;
  isMobileSimulatorOpen: boolean;
  setIsMobileSimulatorOpen: (open: boolean) => void;
}

const initialProfile: UserProfile = {
  name: 'Aryan',
  location: 'Hyderabad, Telangana',
  age: 28,
  householdSize: 4,
  incomeRange: '₹2,50,000 - ₹5,00,000',
  incomeValue: 340000,
  employmentStatus: 'Private',
  insuranceStatus: 'Not Insured',
};

const initialChatMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'user',
    text: 'I have had a fever and headache for two days.',
    time: '10:30 AM',
  },
  {
    id: 'msg-2',
    sender: 'ai',
    text: "Based on the information you've provided, I can help you understand possible areas of concern and appropriate next steps. I cannot provide a medical diagnosis.",
    time: '10:31 AM',
    riskIndicator: 'MODERATE',
    recommendedAction: 'Consider speaking with a qualified healthcare professional.',
    actions: [
      { label: 'Continue Assessment', action: 'assessment', variant: 'primary' },
      { label: 'Find Healthcare', action: 'facility', variant: 'secondary' },
      { label: 'Save Summary', action: 'save_summary', variant: 'secondary' },
      { label: 'Emergency Help', action: 'emergency', variant: 'danger' },
    ]
  }
];

const initialPrograms: FinancialProgram[] = [
  {
    id: 'prog-1',
    name: 'Healthcare Support Program',
    matchScore: 92,
    matchStatus: 'Potentially Eligible',
    coverageAmount: 'Up to ₹5,00,000 / year',
    category: 'Government Aid',
    description: 'Provides critical illness and hospitalization coverage for lower and middle-income families.',
    requirements: ['Annual income below ₹5,00,000', 'Valid residence certificate', 'Income certificate']
  },
  {
    id: 'prog-2',
    name: 'Family Health Benefit Scheme',
    matchScore: 85,
    matchStatus: 'Likely Eligible',
    coverageAmount: 'Up to ₹2,50,000 / family',
    category: 'State Health Mission',
    description: 'Comprehensive outpatient & preventive diagnostic subsidies for household units of 3+ members.',
    requirements: ['Family size > 3', 'State domicile proof', 'Aadhaar / ID verification']
  },
  {
    id: 'prog-3',
    name: 'Medical Aid Assistance',
    matchScore: 73,
    matchStatus: 'Possibly Eligible',
    coverageAmount: 'Direct reimbursement up to ₹1,00,000',
    category: 'Emergency Relief',
    description: 'Immediate relief grant for unexpected surgery and emergency trauma hospitalizations.',
    requirements: ['Hospital admission proof', 'Medical emergency certification']
  },
  {
    id: 'prog-4',
    name: 'Senior Care Financial Support',
    matchScore: 61,
    matchStatus: 'More Information Required',
    coverageAmount: 'Up to ₹3,00,000 for elders',
    category: 'Elderly Welfare',
    description: 'Subsidized chronic medication and geriatric health management for elderly dependents.',
    requirements: ['Age 60+ dependent proof', 'Prescription records']
  }
];

const initialFacilities: HealthcareFacility[] = [
  {
    id: 'fac-1',
    name: 'City Care Hospital',
    type: 'Multi-Speciality Hospital',
    distance: '2.4 km Away',
    rating: 4.8,
    reviewsCount: 128,
    isOpen247: true,
    address: 'Plot 42, Cyber Enclave, Hitec City, Hyderabad',
    phone: '+91 40 2345 6789',
    lat: 17.4435,
    lng: 78.3772,
    image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=600&q=80',
    specialties: ['Emergency', 'Cardiology', 'Internal Medicine', 'Neurology']
  },
  {
    id: 'fac-2',
    name: 'Green Valley Clinic',
    type: 'General Clinic',
    distance: '3.1 km Away',
    rating: 4.5,
    reviewsCount: 84,
    isOpen247: false,
    address: 'Road No. 12, Jubilee Hills, Hyderabad',
    phone: '+91 40 2311 4455',
    lat: 17.4320,
    lng: 78.4070,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
    specialties: ['General Medicine', 'Pediatrics', 'Diagnostics']
  },
  {
    id: 'fac-3',
    name: 'Lifeline Hospital',
    type: 'Multi-Speciality Hospital',
    distance: '4.7 km Away',
    rating: 4.7,
    reviewsCount: 210,
    isOpen247: true,
    address: 'Opp. Metro Pillar 114, Madhapur, Hyderabad',
    phone: '+91 40 2488 9900',
    lat: 17.4490,
    lng: 78.3910,
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80',
    specialties: ['Trauma Center', 'Orthopedics', 'ICU Care', 'Pulmonology']
  },
  {
    id: 'fac-4',
    name: 'Sunshine Diagnostics',
    type: 'Diagnostic Center',
    distance: '2.8 km Away',
    rating: 4.3,
    reviewsCount: 62,
    isOpen247: false,
    address: 'Gachibowli Main Rd, Hyderabad',
    phone: '+91 40 2999 1234',
    lat: 17.4400,
    lng: 78.3550,
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
    specialties: ['MRI / CT Scan', 'Blood Pathology', 'X-Ray', 'Ultrasound']
  }
];

const initialApplication: ApplicationData = {
  id: 'APP-2411',
  programName: 'Healthcare Support Program',
  submittedOn: 'May 10, 2024',
  status: 'Under Review',
  progress: 60,
  nextAction: 'Awaiting review completion',
  notes: 'Your application is under review. We will notify you once a decision is made.',
  timeline: [
    { stepNumber: 1, title: 'Application Created', date: 'May 10, 2024', status: 'completed' },
    { stepNumber: 2, title: 'Documents Verified', date: 'May 12, 2024', status: 'completed' },
    { stepNumber: 3, title: 'Under Review', date: 'May 14, 2024', status: 'current' },
    { stepNumber: 4, title: 'Final Decision', date: 'Pending', status: 'pending' },
    { stepNumber: 5, title: 'Completed', date: 'Pending', status: 'pending' },
  ],
  documents: [
    { id: 'doc-1', title: 'Identity Proof', status: 'Verified', fileName: 'Aadhaar_Card_Aryan.pdf' },
    { id: 'doc-2', title: 'Income Certificate', status: 'Verified', fileName: 'Income_Certificate_2024.pdf' },
    { id: 'doc-3', title: 'Medical Report', status: 'Verified', fileName: 'Diagnostic_Report_May.pdf' },
    { id: 'doc-4', title: 'Residence Proof', status: 'Pending', fileName: 'Electricity_Bill.pdf' }
  ]
};

const initialExtractedDoc: ExtractedDocInfo = {
  documentType: 'Income Certificate',
  name: 'Rahul Sharma',
  income: '₹3,40,000 / Year',
  issueDate: '10 May 2024',
  issuingAuthority: 'Tahsildar Office',
  confidence: 98,
  verified: true
};

const PlatformContext = createContext<PlatformContextType | undefined>(undefined);

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<ActiveView>('board');
  const [userProfile, setUserProfile] = useState<UserProfile>(initialProfile);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [isAiTyping, setIsAiTyping] = useState<boolean>(false);
  const [financialPrograms, setFinancialPrograms] = useState<FinancialProgram[]>(initialPrograms);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(87);
  const [facilities] = useState<HealthcareFacility[]>(initialFacilities);
  const [selectedFacility, setSelectedFacility] = useState<HealthcareFacility | null>(initialFacilities[0]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [applicationData, setApplicationData] = useState<ApplicationData>(initialApplication);
  const [extractedDoc, setExtractedDoc] = useState<ExtractedDocInfo>(initialExtractedDoc);
  const [isAnalyzingDoc, setIsAnalyzingDoc] = useState<boolean>(false);
  const [docFile, setDocFile] = useState<File | null>(null);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState<boolean>(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState<boolean>(false);
  const [applyingProgram, setApplyingProgram] = useState<FinancialProgram | null>(null);
  const [isMobileSimulatorOpen, setIsMobileSimulatorOpen] = useState<boolean>(false);

  const [assessmentState, setAssessmentState] = useState<AssessmentState>({
    step: 2,
    profile: {
      age: 28,
      gender: 'Male',
      preExisting: ['None']
    },
    selectedSymptoms: ['Fever', 'Headache'],
    duration: '2-3 days',
    severity: 6,
    context: 'Seasonal climate change and light chills',
    completed: false,
  });

  const updateAssessmentSymptoms = (symptoms: string[]) => {
    setAssessmentState(prev => ({
      ...prev,
      selectedSymptoms: symptoms
    }));
  };

  const sendChatMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages(prev => [...prev, userMsg]);
    setIsAiTyping(true);

    setTimeout(() => {
      let aiResponseText = "I have analyzed your input. Based on your symptoms, we recommend monitoring your temperature closely, staying hydrated, and checking your eligibility for subsidized care if medication is required.";
      let risk: 'LOW' | 'MODERATE' | 'HIGH' = 'MODERATE';
      let recAction = "Consider consulting a general physician for formal clinical evaluation.";

      const lower = text.toLowerCase();
      if (lower.includes('chest pain') || lower.includes('breath') || lower.includes('severe') || lower.includes('emergency')) {
        risk = 'HIGH';
        aiResponseText = "CRITICAL WARNING: The symptoms described may require immediate emergency attention. Please proceed to the nearest emergency ward or use our facility finder.";
        recAction = "Immediate hospital emergency visit recommended.";
      } else if (lower.includes('mild') || lower.includes('diet') || lower.includes('water')) {
        risk = 'LOW';
        aiResponseText = "Your condition appears to be mild. Continue rest, maintain proper hydration, and observe for 24-48 hours.";
        recAction = "Rest and home hydration monitoring.";
      }

      const aiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'ai',
        text: aiResponseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        riskIndicator: risk,
        recommendedAction: recAction,
        actions: [
          { label: 'Continue Assessment', action: 'assessment', variant: 'primary' },
          { label: 'Find Healthcare', action: 'facility', variant: 'secondary' },
          { label: 'Save Summary', action: 'save_summary', variant: 'secondary' },
          { label: 'Emergency Help', action: 'emergency', variant: 'danger' },
        ]
      };

      setChatMessages(prev => [...prev, aiMsg]);
      setIsAiTyping(false);
    }, 1200);
  };

  const runMatchingScan = () => {
    setIsScanning(true);
    setScanProgress(10);
    const interval = setInterval(() => {
      setScanProgress(p => {
        if (p >= 87) {
          clearInterval(interval);
          setIsScanning(false);
          return 87;
        }
        return p + 11;
      });
    }, 250);
  };

  const analyzeDocument = (file?: File) => {
    if (file) setDocFile(file);
    setIsAnalyzingDoc(true);
    setTimeout(() => {
      setIsAnalyzingDoc(false);
      setExtractedDoc({
        documentType: 'Income Certificate',
        name: userProfile.name || 'Rahul Sharma',
        income: '₹3,40,000 / Year',
        issueDate: '10 May 2024',
        issuingAuthority: 'Tahsildar Office, Govt. of Telangana',
        confidence: 98,
        verified: true
      });
    }, 2000);
  };

  return (
    <PlatformContext.Provider
      value={{
        activeView,
        setActiveView,
        userProfile,
        setUserProfile,
        chatMessages,
        sendChatMessage,
        isAiTyping,
        assessmentState,
        setAssessmentState,
        updateAssessmentSymptoms,
        financialPrograms,
        isScanning,
        scanProgress,
        runMatchingScan,
        facilities,
        selectedFacility,
        setSelectedFacility,
        searchQuery,
        setSearchQuery,
        applicationData,
        setApplicationData,
        extractedDoc,
        setExtractedDoc,
        isAnalyzingDoc,
        docFile,
        analyzeDocument,
        isEmergencyOpen,
        setIsEmergencyOpen,
        isApplyModalOpen,
        setIsApplyModalOpen,
        applyingProgram,
        setApplyingProgram,
        isMobileSimulatorOpen,
        setIsMobileSimulatorOpen
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
};

export const usePlatform = () => {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error('usePlatform must be used within a PlatformProvider');
  }
  return context;
};
