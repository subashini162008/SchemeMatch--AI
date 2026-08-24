import { SceneDefinition } from '../types';

export const SCENES: SceneDefinition[] = [
  {
    id: 1,
    title: 'THE PROBLEM',
    subtitle: 'Government schemes exist, but finding them is difficult',
    startTime: 0,
    endTime: 8,
    duration: 8,
    voiceoverScript: 'India offers hundreds of government schemes to support small businesses. But for millions of small entrepreneurs, finding the right scheme is an overwhelming maze of confusing portals and complex eligibility criteria.',
    onScreenTexts: [
      'Government support exists…',
      'But finding the right scheme is difficult.'
    ],
    cameraAngle: 'wide',
    uiState: {}
  },
  {
    id: 2,
    title: 'ENTER SCHEMEMATCH AI',
    subtitle: 'Find the right government scheme for your business',
    startTime: 8,
    endTime: 15,
    duration: 7,
    voiceoverScript: 'Introducing SchemeMatch AI: an intelligent platform built to bridge the gap between small entrepreneurs and the government support they deserve.',
    onScreenTexts: [
      'SchemeMatch AI',
      'Find the right government scheme for your business.'
    ],
    cameraAngle: 'laptop-screen',
    uiState: {
      activeTab: 'landing',
      highlightedCard: 'cta-button'
    }
  },
  {
    id: 3,
    title: 'CREATE ENTREPRENEUR PROFILE',
    subtitle: 'Capturing real business profile parameters',
    startTime: 15,
    endTime: 25,
    duration: 10,
    voiceoverScript: 'In just seconds, the entrepreneur inputs their business profile: food processing in Tamil Nadu, an existing enterprise with three lakh rupees investment and three employees.',
    onScreenTexts: [
      'Business Type: Food Processing',
      'Location: Tamil Nadu',
      'Business Stage: Existing',
      'Investment: ₹3,00,000',
      'Employees: 3',
      'Annual Turnover: ₹8,00,000',
      'Analyzing your profile…'
    ],
    cameraAngle: 'laptop-screen',
    uiState: {
      activeTab: 'profile',
      progressPercent: 65,
      matchingStep: 1
    }
  },
  {
    id: 4,
    title: 'AI SCHEME MATCHING',
    subtitle: 'Checking rules against verified government database',
    startTime: 25,
    endTime: 37,
    duration: 12,
    voiceoverScript: 'SchemeMatch AI scans thousands of central and state eligibility rules in real time, verifying business category, geographical location, investment ceiling, and promoter demographics.',
    onScreenTexts: [
      'Analyzing eligibility…',
      'Matching business type… ✓',
      'Checking location… ✓',
      'Checking investment limit… ✓',
      'Checking entrepreneur profile… ✓',
      'Checking income criteria… ✓',
      '3 Suitable Schemes Found',
      '🥇 Scheme A — 94% Match',
      '🥈 Scheme B — 87% Match',
      '🥉 Scheme C — 74% Match'
    ],
    cameraAngle: 'hud-scan',
    uiState: {
      activeTab: 'matching',
      progressPercent: 100,
      highlightedCard: 'scheme-pmfme',
      matchingStep: 5
    }
  },
  {
    id: 5,
    title: 'EXPLAINABLE AI',
    subtitle: 'Deep transparent breakdown of why you qualify',
    startTime: 37,
    endTime: 47,
    duration: 10,
    voiceoverScript: 'SchemeMatch AI does not just give a recommendation—it explains why you qualify with crystal clear transparency, breaking down complex policy terms into plain, actionable facts.',
    onScreenTexts: [
      'Why do you match?',
      '✓ Business type matches',
      '✓ Location is eligible',
      '✓ Investment is within the allowed range',
      '✓ Entrepreneur profile matches',
      '✓ Income criteria satisfied',
      'Match Score: 94%'
    ],
    cameraAngle: 'closeup',
    uiState: {
      activeTab: 'explainable',
      activeModal: 'explainable-modal',
      highlightedCard: 'scheme-pmfme'
    }
  },
  {
    id: 6,
    title: 'DOCUMENT GAP DETECTION',
    subtitle: 'Proactive document audit prevents application rejection',
    startTime: 47,
    endTime: 56,
    duration: 9,
    voiceoverScript: 'Before you apply, our document gap engine verifies your required paperwork, spotting missing certificates so your application is never rejected.',
    onScreenTexts: [
      'Required Documents',
      'Business Registration ✓',
      'Bank Proof ✓',
      'Income Certificate ✓',
      'Required Certificate ⚠ Missing',
      'You are missing 1 required document.',
      'Complete this requirement to improve your application readiness.'
    ],
    cameraAngle: 'laptop-screen',
    uiState: {
      activeTab: 'documents',
      documentAlert: true,
      readinessScore: 83
    }
  },
  {
    id: 7,
    title: 'APPLICATION ROADMAP',
    subtitle: 'Step-by-step guidance from start to subsidy disbursal',
    startTime: 56,
    endTime: 67,
    duration: 11,
    voiceoverScript: 'From instant eligibility and document preparation to portal submission and bank approval, SchemeMatch AI provides an interactive, end-to-end execution roadmap.',
    onScreenTexts: [
      'Profile ✓',
      'Eligibility ✓',
      'Documents ✓',
      'Application → Current Step',
      'Verification',
      'Approval',
      'Next Step: Upload required document',
      'Application readiness: 83%'
    ],
    cameraAngle: 'laptop-screen',
    uiState: {
      activeTab: 'roadmap',
      readinessScore: 83
    }
  },
  {
    id: 8,
    title: 'FINAL IMPACT',
    subtitle: 'Right Scheme. Right Entrepreneur. Right Time.',
    startTime: 67,
    endTime: 75,
    duration: 8,
    voiceoverScript: 'Empowering every small entrepreneur with the right scheme at the right time. SchemeMatch AI.',
    onScreenTexts: [
      'SchemeMatch AI',
      'Right Scheme. Right Entrepreneur. Right Time.',
      'AI-powered scheme discovery and eligibility matching for entrepreneurs.'
    ],
    cameraAngle: 'wide',
    uiState: {
      activeTab: 'impact'
    }
  }
];

export const TOTAL_DEMO_DURATION = 75; // seconds
