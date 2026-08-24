import { Scheme, EntrepreneurProfile } from '../types';

export const DEFAULT_DEMO_PROFILE: EntrepreneurProfile = {
  name: 'Meera Sundaram',
  businessName: 'Annapoorna Traditional Spices & Agro Foods',
  businessType: 'Food Processing',
  sector: 'Agro & Food Processing',
  location: 'Madurai, Tamil Nadu',
  state: 'Tamil Nadu',
  areaType: 'Rural',
  businessStage: 'Existing',
  investment: 300000,
  employees: 3,
  annualTurnover: 800000,
  socialCategory: 'OBC',
  gender: 'Female',
  specialCategory: ['Women Entrepreneur', 'Rural Enterprise']
};

export const SCHEMES_DATABASE: Scheme[] = [
  {
    id: 'scheme-pmfme',
    code: 'PMFME',
    name: 'PM Formalisation of Micro food processing Enterprises',
    fullName: 'Pradhan Mantri Formalisation of Micro Food Processing Enterprises (PMFME Scheme)',
    ministry: 'Ministry of Food Processing Industries (MoFPI)',
    badge: '🥇 Scheme A — 94% Match',
    matchScore: 94,
    benefitType: 'Subsidy',
    financialBenefit: '35% Credit-Linked Capital Subsidy up to ₹10 Lakhs',
    maxSubsidy: '₹10,00,000 (35% of eligible project cost)',
    interestRate: 'Standard Bank MSME Lending Rate with Interest Subvention',
    tagline: 'Ideal match for micro food processing units scaling operations',
    description: 'Under the Aatmanirbhar Bharat Abhiyan, PMFME provides financial, technical, and business support for upgrading existing micro food processing enterprises.',
    rules: [
      {
        id: 'r1',
        title: 'Business type matches',
        description: 'Targeted exclusively at individual micro food processors and SHGs.',
        isSatisfied: true,
        userValue: 'Food Processing',
        requiredValue: 'Food Processing & Agri-allied',
        weight: 25
      },
      {
        id: 'r2',
        title: 'Location is eligible',
        description: 'Tamil Nadu District One District One Product (ODOP) recognized zone.',
        isSatisfied: true,
        userValue: 'Tamil Nadu (Rural)',
        requiredValue: 'All States / Rural & Semi-Urban priority',
        weight: 20
      },
      {
        id: 'r3',
        title: 'Investment is within the allowed range',
        description: 'Individual units with project cost up to ₹10 Lakhs eligible for 35% capital subsidy.',
        isSatisfied: true,
        userValue: '₹3,00,000 (Existing)',
        requiredValue: '₹1 Lakh – ₹10 Lakhs',
        weight: 20
      },
      {
        id: 'r4',
        title: 'Entrepreneur profile matches',
        description: 'Women / Special category entrepreneurs receive expedited district scrutiny.',
        isSatisfied: true,
        userValue: 'Female / OBC Entrepreneur',
        requiredValue: 'Individual / Women / SHG',
        weight: 15
      },
      {
        id: 'r5',
        title: 'Income criteria satisfied',
        description: 'Turnover within micro-enterprise threshold with minimum 10% promoter contribution.',
        isSatisfied: true,
        userValue: '₹8,00,000 Annual Turnover',
        requiredValue: '< ₹5 Crores (Micro Enterprise)',
        weight: 14
      }
    ],
    documents: [
      {
        id: 'doc-1',
        name: 'Business Registration (Udyam / Shop Act)',
        description: 'Udyam Aadhaar Registration certificate verifying MSME status.',
        isUploaded: true,
        status: 'verified',
        authority: 'Ministry of MSME (udyamregistration.gov.in)',
        critical: true
      },
      {
        id: 'doc-2',
        name: 'Bank Proof & 6 Months Statement',
        description: 'Current or Savings bank statement with IFSC and account verification.',
        isUploaded: true,
        status: 'verified',
        authority: 'Bank Branch',
        critical: true
      },
      {
        id: 'doc-3',
        name: 'Income Certificate / ITR',
        description: 'Proof of annual business turnover or local revenue officer income certificate.',
        isUploaded: true,
        status: 'verified',
        authority: 'Revenue Dept / Tax Dept',
        critical: true
      },
      {
        id: 'doc-4',
        name: 'Food Safety & Standards (FSSAI) License',
        description: 'Mandatory registration certificate for manufacturing or packing food articles.',
        isUploaded: false,
        status: 'missing',
        authority: 'Food Safety & Standards Authority of India (FSSAI)',
        helpLink: 'https://foscos.fssai.gov.in',
        critical: true
      }
    ],
    applicationRoadmap: [
      {
        stepNumber: 1,
        title: 'Complete Profile & Eligibility Validation',
        description: 'SchemeMatch AI maps ODOP product classification and confirms 94% rule fulfillment.',
        estimatedDays: 'Day 1 (Completed)',
        portalName: 'SchemeMatch AI Portal'
      },
      {
        stepNumber: 2,
        title: 'Resolve Missing FSSAI Registration',
        description: 'Apply for basic FSSAI food business registration on FoSCoS portal (takes 3-5 days).',
        estimatedDays: 'Days 2–4 (Action Required)',
        portalName: 'FSSAI FoSCoS Portal'
      },
      {
        stepNumber: 3,
        title: 'Detailed Project Report (DPR) Auto-Drafting',
        description: 'Generate standardized DPR with quotation for processing machinery and working capital.',
        estimatedDays: 'Day 5',
        portalName: 'SchemeMatch AI DPR Generator'
      },
      {
        stepNumber: 4,
        title: 'Online Application Submission to DRP',
        description: 'Submit on MoFPI PMFME Portal to District Resource Person (DRP) for initial endorsement.',
        estimatedDays: 'Days 6–10',
        portalName: 'MoFPI PMFME Portal (pmfme.mofpi.gov.in)'
      },
      {
        stepNumber: 5,
        title: 'Bank Sanction & Subsidy Disbursal',
        description: 'District Level Committee reviews file -> Lending Bank issues loan letter -> 35% subsidy credited.',
        estimatedDays: 'Days 15–25',
        portalName: 'Participating Public / Private Sector Bank'
      }
    ]
  },
  {
    id: 'scheme-pmegp',
    code: 'PMEGP',
    name: 'Prime Minister Employment Generation Programme',
    fullName: 'Prime Minister Employment Generation Programme (PMEGP)',
    ministry: 'Ministry of MSME & KVIC',
    badge: '🥈 Scheme B — 87% Match',
    matchScore: 87,
    benefitType: 'Loan with Subsidy',
    financialBenefit: 'Up to 35% Margin Money Subsidy on loans up to ₹50 Lakhs',
    maxSubsidy: '35% in Rural Areas for Special Category (Women / OBC)',
    interestRate: 'Bank Base Rate (approx 8.5% - 9.5%)',
    tagline: 'Credit-linked subsidy programme for generating micro-enterprise employment',
    description: 'PMEGP facilitates credit to first-generation and micro entrepreneurs in manufacturing and services sector with substantial government margin subsidy.',
    rules: [
      {
        id: 'pmegp-r1',
        title: 'Business type matches manufacturing / agro',
        description: 'Food processing qualifies under manufacturing category.',
        isSatisfied: true,
        userValue: 'Food Processing',
        requiredValue: 'Manufacturing / Service',
        weight: 25
      },
      {
        id: 'pmegp-r2',
        title: 'Rural Location benefit applies',
        description: 'Eligible for highest 35% subsidy rate in rural locations (25% in urban).',
        isSatisfied: true,
        userValue: 'Rural Madurai, Tamil Nadu',
        requiredValue: 'Rural / Urban',
        weight: 25
      },
      {
        id: 'pmegp-r3',
        title: 'Project cost within limits',
        description: 'Projects up to ₹50 Lakhs for manufacturing sector allowed.',
        isSatisfied: true,
        userValue: '₹3,00,000 project size',
        requiredValue: 'Up to ₹50,00,000',
        weight: 20
      },
      {
        id: 'pmegp-r4',
        title: 'EDP Training prerequisite',
        description: 'Requires 10-day Entrepreneurship Development Programme (EDP) prior to first disbursement.',
        isSatisfied: false,
        userValue: 'Not yet enrolled in EDP',
        requiredValue: 'Completed or Mandatory Undertaking',
        weight: 17
      }
    ],
    documents: [
      {
        id: 'pmegp-doc-1',
        name: 'Aadhaar Card & Photo ID',
        description: 'Identity verification of the primary promoter.',
        isUploaded: true,
        status: 'verified',
        authority: 'UIDAI',
        critical: true
      },
      {
        id: 'pmegp-doc-2',
        name: 'Caste / Category Certificate',
        description: 'OBC/Women certificate for claiming 35% special category subsidy rate.',
        isUploaded: true,
        status: 'verified',
        authority: 'Tahsildar / State Portal',
        critical: true
      },
      {
        id: 'pmegp-doc-3',
        name: 'Detailed Project Report (DPR)',
        description: 'Project cost breakdown, machinery quote, cash flow projections.',
        isUploaded: false,
        status: 'missing',
        authority: 'KVIC / Chartered Accountant / SchemeMatch AI',
        critical: true
      }
    ],
    applicationRoadmap: [
      {
        stepNumber: 1,
        title: 'KVIC Portal Registration',
        description: 'Submit online form with agency choice (KVIC / KVIB / DIC).',
        estimatedDays: 'Day 1',
        portalName: 'KVIC PMEGP e-Portal'
      },
      {
        stepNumber: 2,
        title: 'Task Force Scrutiny',
        description: 'District Level Task Force Committee (DLTFC) interview and screening.',
        estimatedDays: 'Days 7–14',
        portalName: 'District Industries Centre (DIC)'
      },
      {
        stepNumber: 3,
        title: 'Online EDP Training',
        description: 'Complete 10-day digital training on Samadhaan / KVIC platform.',
        estimatedDays: 'Days 15–25',
        portalName: 'e-EDP Training Portal'
      }
    ]
  },
  {
    id: 'scheme-mudra',
    code: 'PMMY',
    name: 'Pradhan Mantri MUDRA Yojana (Kishore Category)',
    fullName: 'Pradhan Mantri MUDRA Yojana (PMMY) - Kishore Stage',
    ministry: 'Ministry of Finance & SIDBI',
    badge: '🥉 Scheme C — 74% Match',
    matchScore: 74,
    benefitType: 'Collateral-Free Loan',
    financialBenefit: 'Collateral-free working capital loan up to ₹5,00,000',
    maxSubsidy: 'No direct subsidy, 0% collateral requirement + Credit Guarantee (CGFMU)',
    interestRate: '8.4% - 10.5% p.a.',
    tagline: 'Fast collateral-free credit for existing micro units seeking expansion',
    description: 'MUDRA provides collateral-free loans to micro and small non-farm enterprises. Kishore category covers loans between ₹50,000 and ₹5,00,000.',
    rules: [
      {
        id: 'mudra-r1',
        title: 'Business stage matches Kishore category',
        description: 'Funding for existing small units requiring ₹50,000 to ₹5 Lakhs.',
        isSatisfied: true,
        userValue: '₹3,00,000 Requirement',
        requiredValue: '₹50,000 – ₹5,00,000',
        weight: 30
      },
      {
        id: 'mudra-r2',
        title: 'Non-corporate small business sector',
        description: 'Food processing enterprise meets non-corporate eligibility.',
        isSatisfied: true,
        userValue: 'Proprietorship Enterprise',
        requiredValue: 'Proprietorship / Partnership',
        weight: 25
      },
      {
        id: 'mudra-r3',
        title: 'No Direct Government Capital Grant',
        description: 'Unlike PMFME, MUDRA does not provide a 35% non-repayable capital subsidy.',
        isSatisfied: false,
        userValue: 'Seeking Grant/Subsidy',
        requiredValue: 'Loan Only',
        weight: 19
      }
    ],
    documents: [
      {
        id: 'mudra-doc-1',
        name: 'Udyam Registration Certificate',
        description: 'Proof of MSME registration.',
        isUploaded: true,
        status: 'verified',
        authority: 'Ministry of MSME',
        critical: true
      },
      {
        id: 'mudra-doc-2',
        name: 'Past 12 Months Bank Statement',
        description: 'Transaction history validating ongoing ₹8L annual turnover.',
        isUploaded: true,
        status: 'verified',
        authority: 'Bank Branch',
        critical: true
      }
    ],
    applicationRoadmap: [
      {
        stepNumber: 1,
        title: 'Udyamimitra Application Submission',
        description: 'Submit digital MUDRA loan application to 3 preferred local banks.',
        estimatedDays: 'Day 1',
        portalName: 'Udyamimitra Portal (udyamimitra.in)'
      },
      {
        stepNumber: 2,
        title: 'Branch Verification & Appraisal',
        description: 'Bank manager conducts shop visit and checks credit score / GST records.',
        estimatedDays: 'Days 3–7',
        portalName: 'Selected Lending Bank'
      }
    ]
  },
  {
    id: 'scheme-standup',
    code: 'STANDUP-INDIA',
    name: 'Stand-Up India Scheme for Women & SC/ST',
    fullName: 'Stand-Up India Scheme for Greenfield Enterprises',
    ministry: 'Ministry of Finance & SIDBI',
    badge: 'Scheme D — 68% Match',
    matchScore: 68,
    benefitType: 'Collateral-Free Loan',
    financialBenefit: 'Bank loans between ₹10 Lakhs and ₹1 Crore for Greenfield Enterprises',
    maxSubsidy: 'Margin money support from state schemes',
    interestRate: 'MCLR + 3% + Tenor Premium',
    tagline: 'Dedicated financing for SC/ST and Women entrepreneurs setting up greenfield ventures',
    description: 'Promotes entrepreneurship among women and SC/ST communities for manufacturing, services, or agri-allied activities.',
    rules: [
      {
        id: 'su-r1',
        title: 'Women entrepreneur eligibility',
        description: 'Woman holding 100% equity in the enterprise.',
        isSatisfied: true,
        userValue: 'Female Entrepreneur',
        requiredValue: 'Woman / SC / ST',
        weight: 35
      },
      {
        id: 'su-r2',
        title: 'Greenfield vs Existing Enterprise constraint',
        description: 'Scheme requires first time venture (greenfield); existing unit requires special restructuring.',
        isSatisfied: false,
        userValue: 'Existing Business (3 yrs)',
        requiredValue: 'Greenfield (New Venture)',
        weight: 33
      }
    ],
    documents: [
      {
        id: 'su-doc-1',
        name: 'Proof of Women / SC / ST Category',
        description: 'Identity and community certificate.',
        isUploaded: true,
        status: 'verified',
        authority: 'State Authority',
        critical: true
      }
    ],
    applicationRoadmap: [
      {
        stepNumber: 1,
        title: 'StandUp Mitra Registration',
        description: 'Online registration with handholding agency.',
        estimatedDays: 'Day 1',
        portalName: 'standupmitra.in'
      }
    ]
  }
];
