// AI Glasses concepts. Moved from the claude.ai artifact "ai-glasses-case-studies.jsx" (Chinmay Laghate, 2026).
// Speculative concept work: feasibility, market and financial figures are directional projections, not measured data.

export type Status = 'ready' | 'developing' | 'blocked';
export type Severity = 'High' | 'Medium' | 'Low';
export interface GlassesConcept {
  id: string; num: string; name: string; tagline: string; category: string; color: string; bgColor: string;
  feasibility: number; timeToMarket: string; marketSize: string; targetUsers: string; vision: string; problem: string;
  feasibilityCheck: { aspect: string; status: Status; note: string }[];
  implementation: { phase: string; timeline: string; milestones: string[] }[];
  techStack: { hardware: string[]; software: string[]; ai: string[]; data: string[] };
  designProcess: { stage: string; activities: string[] }[];
  ia: { topLevel: string[]; keyInteractions: string[] };
  businessModel: { revenue: string[]; pricing: string; unitEconomics: string };
  gtm: { phases: string[]; channels: string[] };
  competitive: { name: string; strength: string; weakness: string }[];
  financial: { projections: { year: string; revenue: number; users: number; expenses: number }[]; keyMetrics: { cac: string; ltv: string; arpu: string; burn: string } };
  risks: { risk: string; severity: Severity; mitigation: string }[];
}

export const concepts: GlassesConcept[] = [
  {
    id: 'empathy-lens',
    num: '01',
    name: 'Empathy Lens',
    tagline: 'Read the room before you speak',
    category: 'Emotional Intelligence',
    color: '#2563EB',
    bgColor: '#EFF6FF',
    feasibility: 72,
    timeToMarket: '24 to 36 months',
    marketSize: '$12B by 2030',
    targetUsers: 'Leaders, therapists, sales, parents',
    vision: 'Empathy Lens turns every face-to-face moment into a chance for deeper connection. It uses on-device AI to read micro expressions, voice tone, and body posture, then shows a gentle color aura around people in your view. You understand how someone truly feels, before they find the words. This is social intelligence, given to everyone.',
    problem: 'Most people miss 60 to 70 percent of the emotional signals in a conversation. This causes broken relationships, failed meetings, poor parenting moments, and lost business deals. Current tools are reactive. They analyze after the fact. People need help in the moment, when it matters.',
    feasibilityCheck: [
      { aspect: 'Micro expression AI', status: 'ready', note: 'Affectiva, Hume AI, and Apple Vision models are production grade today' },
      { aspect: 'On device inference', status: 'ready', note: 'Apple Neural Engine and Meta Orion silicon can run small vision models in real time' },
      { aspect: 'Voice tone analysis', status: 'ready', note: 'OpenAI Whisper and Hume EVI deliver real time prosody detection' },
      { aspect: 'Privacy framework', status: 'developing', note: 'Local only processing is the blocker. No cloud uploads allowed' },
      { aspect: 'Subtle AR overlay', status: 'developing', note: 'Needs high contrast display for outdoor use. Meta Orion handles indoor well' },
      { aspect: 'Ethical guardrails', status: 'developing', note: 'Industry needs consent standards. Legal clarity is pending' }
    ],
    implementation: [
      { phase: 'Phase 1 - Foundation', timeline: 'Months 1 to 6', milestones: ['Partner with Hume AI for emotion models', 'Build on device inference pipeline', 'Design aura visualization system', 'Privacy architecture with zero cloud data'] },
      { phase: 'Phase 2 - Alpha', timeline: 'Months 7 to 12', milestones: ['100 user closed beta', 'Tune models for cross cultural accuracy', 'Add consent gestures for subjects', 'Battery optimization to 4 hour use'] },
      { phase: 'Phase 3 - Beta', timeline: 'Months 13 to 20', milestones: ['10,000 user open beta', 'Integrate with Meta Orion and Apple SDK', 'Launch coaching mode for therapists', 'Partner with Fortune 500 HR teams'] },
      { phase: 'Phase 4 - Launch', timeline: 'Months 21 to 36', milestones: ['Public release on 3 platforms', 'Enterprise tier for leadership teams', 'Clinical version for autism support', 'Global availability in 12 languages'] }
    ],
    techStack: {
      hardware: ['Meta Orion waveguide display', 'Apple AI Glasses neural engine', 'On device camera array', 'Spatial audio microphones'],
      software: ['iOS 20 SDK', 'Meta Presence Platform', 'WebXR for cross platform', 'Native Swift and Kotlin'],
      ai: ['Hume AI EVI for voice', 'Affectiva SDK for faces', 'Custom vision transformer for micro expressions', 'Local LLM for context fusion'],
      data: ['No personal data storage', 'Federated learning for model updates', 'Synthetic training datasets', 'Consent tokens on device']
    },
    designProcess: [
      { stage: 'Discovery', activities: ['Interview 50 therapists, sales leaders, autistic adults', 'Shadow real meetings to map emotional blind spots', 'Map 30 cultural differences in expression', 'Audit existing emotion AI tools'] },
      { stage: 'Define', activities: ['Build 5 user personas', 'Create job stories for 12 daily use cases', 'Define ethical boundaries and consent model', 'Set success metrics for relationship quality'] },
      { stage: 'Design', activities: ['Color system for 8 emotion states', 'Test aura visibility in 6 lighting conditions', 'Prototype 4 privacy gestures', 'Design accessibility layer for color blind users'] },
      { stage: 'Deliver', activities: ['Design tokens for cross platform consistency', 'Motion system for smooth aura transitions', 'Haptic feedback for eyes free mode', 'Onboarding with consent education'] }
    ],
    ia: {
      topLevel: ['Live View', 'Session History', 'Learning Mode', 'Privacy Controls', 'Settings'],
      keyInteractions: ['Glance to activate aura', 'Whisper to log a moment', 'Blink twice to hide', 'Pinch to save insight', 'Voice command for coaching tips']
    },
    businessModel: {
      revenue: ['Consumer subscription at $14.99 per month', 'Enterprise tier at $49 per user per month', 'Clinical license for therapists at $99 per month', 'SDK licensing to third party apps'],
      pricing: 'Freemium with 3 sessions per day free, unlimited on paid tier',
      unitEconomics: 'Target 75 percent gross margin, 18 month payback, 4 percent monthly churn'
    },
    gtm: {
      phases: ['Year 1: Therapist and coach community. 500 design partners', 'Year 2: Enterprise leadership programs. Partner with McKinsey, BCG', 'Year 3: Consumer launch through Apple and Meta stores', 'Year 4: Clinical FDA path for autism and dementia support'],
      channels: ['Direct to therapist associations', 'Enterprise leadership programs', 'App store featured placement', 'Medical partner network', 'Content marketing through psychology press']
    },
    competitive: [
      { name: 'Hume AI', strength: 'Best in class emotion models', weakness: 'No consumer hardware presence' },
      { name: 'Affectiva (Smart Eye)', strength: 'Automotive and research scale', weakness: 'Focus on cars, not wearables' },
      { name: 'Apple Vision Pro', strength: 'Hardware and ecosystem', weakness: 'Not wearable for all day use yet' },
      { name: 'Meta Reality Labs', strength: 'Cheaper hardware, social reach', weakness: 'Trust concerns on data privacy' }
    ],
    financial: {
      projections: [
        { year: 'Y1', revenue: 2, users: 10, expenses: 8 },
        { year: 'Y2', revenue: 12, users: 75, expenses: 18 },
        { year: 'Y3', revenue: 48, users: 280, expenses: 42 },
        { year: 'Y4', revenue: 120, users: 650, expenses: 80 },
        { year: 'Y5', revenue: 240, users: 1200, expenses: 140 }
      ],
      keyMetrics: { cac: '$38', ltv: '$340', arpu: '$168', burn: '$2.1M per month' }
    },
    risks: [
      { risk: 'Privacy backlash from reading faces without consent', severity: 'High', mitigation: 'Build opt in consent tokens at device level. Transparent LED when active' },
      { risk: 'Emotion AI accuracy varies across cultures and neurodivergent people', severity: 'High', mitigation: 'Diverse training data. Cultural calibration. Clinical review board' },
      { risk: 'Regulatory restrictions in EU and California', severity: 'Medium', mitigation: 'Early engagement with GDPR and CCPA experts. Local only processing' },
      { risk: 'Users may over rely on AI instead of learning empathy', severity: 'Medium', mitigation: 'Coaching mode that fades with user skill growth' }
    ]
  },
  {
    id: 'second-mind',
    num: '02',
    name: 'Second Mind',
    tagline: 'Every moment you see, remembered forever',
    category: 'Memory Augmentation',
    color: '#D97706',
    bgColor: '#FFFBEB',
    feasibility: 65,
    timeToMarket: '30 to 42 months',
    marketSize: '$28B by 2032',
    targetUsers: 'Knowledge workers, elderly, students',
    vision: 'Second Mind is a passive memory layer for your whole life. It quietly tags every face, place, object, and conversation you see. Later, you whisper a question or think a thought, and it surfaces the exact moment you need. Your memory is no longer a weakness. It becomes a searchable, structured part of who you are.',
    problem: 'Human memory loses 50 percent of what we learn in one hour. We forget names, places, where we left keys, and moments with our children. Note apps require active input. Cameras require framing. We need memory that works without effort, like breathing.',
    feasibilityCheck: [
      { aspect: 'Passive capture', status: 'ready', note: 'Meta Ray Bans and Humane Pin already do always on capture' },
      { aspect: 'Semantic search over video', status: 'ready', note: 'Google Gemini and OpenAI can search video transcripts and visual frames' },
      { aspect: 'Battery for all day use', status: 'blocked', note: 'Current glasses last 4 to 6 hours. Needs new silicon or offload to phone' },
      { aspect: 'On device storage', status: 'developing', note: '24 hours of capture needs 50GB. Compression must improve 4x' },
      { aspect: 'Privacy law clearance', status: 'blocked', note: 'Illinois BIPA, EU GDPR, and some states ban passive recording' },
      { aspect: 'Consent of other people', status: 'developing', note: 'Needs social and legal frameworks for ambient capture' }
    ],
    implementation: [
      { phase: 'Phase 1 - Research', timeline: 'Months 1 to 9', milestones: ['Build compression and indexing pipeline', 'Design semantic memory graph', 'Legal review in 15 jurisdictions', 'Prototype privacy LED and audio beacon'] },
      { phase: 'Phase 2 - Controlled beta', timeline: 'Months 10 to 18', milestones: ['Deploy to 200 knowledge workers', 'Partner with Alzheimer care homes', 'Refine natural language query', 'Build deletion and forgetting rituals'] },
      { phase: 'Phase 3 - Consumer pilot', timeline: 'Months 19 to 30', milestones: ['5,000 user pilot in three states', 'Launch with Meta and Apple partnership', 'Tiered storage with cloud and local', 'Family sharing with consent'] },
      { phase: 'Phase 4 - Scale', timeline: 'Months 31 to 42', milestones: ['Global launch in compliant regions', 'Integration with health and wellness platforms', 'Open API for developers', 'Long term memory studies with universities'] }
    ],
    techStack: {
      hardware: ['All day battery glasses', 'High compression silicon', 'Secure enclave for memory', 'Paired phone for heavy compute'],
      software: ['Rust based capture engine', 'SQLite for local memory graph', 'On device embedding models', 'End to end encrypted sync'],
      ai: ['CLIP for visual understanding', 'Whisper for speech to text', 'Small language model for queries', 'Custom vector search on device'],
      data: ['100 percent local by default', 'User controlled retention from 1 day to forever', 'Deletion propagates across devices', 'Zero training on user data']
    },
    designProcess: [
      { stage: 'Discovery', activities: ['Ethnography of memory loss patients', 'Shadow knowledge workers to map forgotten tasks', 'Interview privacy advocates and lawyers', 'Study Shinto and Buddhist views on memory'] },
      { stage: 'Define', activities: ['Design principle of minimum capture', 'Build consent and forgetting flows', 'Define memory hierarchy and tags', 'Map 20 daily recall scenarios'] },
      { stage: 'Design', activities: ['Invisible UI with whisper commands', 'Create memory spaces with spatial anchors', 'Visual language for private vs shared', 'Design the forgetting ritual'] },
      { stage: 'Deliver', activities: ['Cross platform memory sync protocol', 'Accessibility for low vision users', 'Multilingual query in 20 languages', 'Onboarding that teaches memory hygiene'] }
    ],
    ia: {
      topLevel: ['Ask Memory', 'Timeline', 'People', 'Places', 'Forgotten', 'Settings'],
      keyInteractions: ['Whisper query for instant recall', 'Say forget that to delete last 10 minutes', 'Look at object to tag it', 'Voice command to share memory with family']
    },
    businessModel: {
      revenue: ['Consumer subscription at $19.99 per month for unlimited memory', 'Family plan at $29.99 per month for 5 people', 'Enterprise at $79 per user per month for compliance features', 'Clinical license for memory care at $149 per patient per month'],
      pricing: 'Free tier with 7 day memory, paid for longer retention',
      unitEconomics: 'Gross margin 68 percent after storage costs, 3 percent monthly churn, 22 month payback'
    },
    gtm: {
      phases: ['Year 1: Alzheimer and dementia care partnerships', 'Year 2: Knowledge worker focus with Fortune 500 pilots', 'Year 3: Consumer through Meta and Apple stores', 'Year 4: Education and research market'],
      channels: ['Medical and memory care networks', 'Enterprise via HR and learning leaders', 'App store and hardware bundles', 'Content marketing on productivity and aging']
    },
    competitive: [
      { name: 'Rewind AI', strength: 'Mac and iPhone memory search', weakness: 'Not on glasses yet' },
      { name: 'Humane AI Pin', strength: 'Passive capture pioneer', weakness: 'Hardware issues and shutdown' },
      { name: 'Meta Ray Ban', strength: 'Mass market glasses with camera', weakness: 'Active capture only, no memory layer' },
      { name: 'Google Gemini Live', strength: 'Multimodal search', weakness: 'Phone bound, not ambient' }
    ],
    financial: {
      projections: [
        { year: 'Y1', revenue: 1, users: 5, expenses: 9 },
        { year: 'Y2', revenue: 8, users: 35, expenses: 18 },
        { year: 'Y3', revenue: 42, users: 175, expenses: 48 },
        { year: 'Y4', revenue: 135, users: 520, expenses: 95 },
        { year: 'Y5', revenue: 320, users: 1100, expenses: 180 }
      ],
      keyMetrics: { cac: '$52', ltv: '$480', arpu: '$230', burn: '$3.2M per month' }
    },
    risks: [
      { risk: 'Illegal recording in two party consent states', severity: 'High', mitigation: 'Visible LED, audio chirp, geo fencing for illegal zones, consent handshake via nearby device' },
      { risk: 'Data breach of deeply personal memory', severity: 'High', mitigation: 'End to end encryption, zero knowledge architecture, local first design' },
      { risk: 'Battery and storage limits', severity: 'Medium', mitigation: 'Smart sampling, edge compression, paired phone offload, selective capture by context' },
      { risk: 'Social friction when others do not want to be recorded', severity: 'High', mitigation: 'Visible indicators, polite pause gestures, opt out tokens broadcast by non users' }
    ]
  },
  {
    id: 'ghost-hands',
    num: '03',
    name: 'Ghost Hands',
    tagline: 'Learn any skill by watching a master',
    category: 'Skill Transfer',
    color: '#7C3AED',
    bgColor: '#F5F3FF',
    feasibility: 82,
    timeToMarket: '18 to 24 months',
    marketSize: '$18B by 2030',
    targetUsers: 'Students, craftspeople, surgeons, athletes',
    vision: 'Ghost Hands shows a transparent overlay of an expert doing a skill, right on top of your own hands. Learning guitar, cooking, surgery, or pottery becomes visual and spatial. The 10,000 hour rule collapses into a few hundred. Skill transfer becomes democratic, fast, and global.',
    problem: 'Most skills need a human teacher. Video tutorials fail because the angle is wrong and your hands do not match the screen. Good teachers are rare and expensive. The result is that most people give up on skills they love. We need a new way to transfer muscle memory.',
    feasibilityCheck: [
      { aspect: 'Hand tracking', status: 'ready', note: 'Meta Quest, Apple Vision Pro, and Ultraleap solve this today' },
      { aspect: 'AR overlay precision', status: 'ready', note: 'Sub millimeter overlays possible on Orion class hardware' },
      { aspect: 'Expert motion capture library', status: 'developing', note: 'Needs scaled production of expert recordings' },
      { aspect: 'Real time feedback loop', status: 'ready', note: 'Current AI can compare hand poses and suggest corrections' },
      { aspect: 'Cross skill generalization', status: 'developing', note: 'Each skill needs its own tuned model' },
      { aspect: 'Motion sickness and depth cues', status: 'developing', note: 'Needs careful UX to avoid discomfort' }
    ],
    implementation: [
      { phase: 'Phase 1 - Skill foundation', timeline: 'Months 1 to 6', milestones: ['Build expert capture studio', 'Record 10 skills in depth', 'Design hand overlay system', 'Build feedback engine'] },
      { phase: 'Phase 2 - Alpha', timeline: 'Months 7 to 12', milestones: ['500 learner beta', 'Measure learning speed gains', 'Tune for left handed users', 'Expand to 50 skills'] },
      { phase: 'Phase 3 - Marketplace', timeline: 'Months 13 to 18', milestones: ['Open platform for experts to upload skills', 'Revenue share with masters', 'Launch with music, cooking, craft', 'Integrate with classes and schools'] },
      { phase: 'Phase 4 - Scale', timeline: 'Months 19 to 24', milestones: ['500 skills in library', 'Medical and surgical market entry', 'Corporate training partnerships', 'International language support'] }
    ],
    techStack: {
      hardware: ['Apple Vision Pro', 'Meta Orion', 'Ultra precise hand tracking sensors', 'Haptic feedback rings'],
      software: ['Unity and Unreal for rendering', 'WebXR for cross platform', 'MediaPipe for hand detection', 'Custom skill DSL for recording'],
      ai: ['Pose matching neural networks', 'Real time motion analysis', 'Personalized coaching LLM', 'Progress prediction models'],
      data: ['Expert performance library', 'Anonymized learner progress', 'Skill difficulty ratings', 'Community tagged corrections']
    },
    designProcess: [
      { stage: 'Discovery', activities: ['Work with music teachers, chefs, and surgeons', 'Film 20 expert sessions to understand teaching', 'Interview 100 learners who gave up on skills', 'Study apprenticeship traditions across cultures'] },
      { stage: 'Define', activities: ['Skill decomposition framework', 'Feedback pattern library', 'Define mastery levels and progression', 'Accessibility for disabled learners'] },
      { stage: 'Design', activities: ['Hand overlay transparency tuning', 'Visual correction cues without overwhelming', 'Celebration moments for milestones', 'Design for different handedness and body types'] },
      { stage: 'Deliver', activities: ['Open skill SDK for educators', 'Library of reusable interaction patterns', 'Voice coaching integration', 'Offline mode for remote learners'] }
    ],
    ia: {
      topLevel: ['Learn', 'My Skills', 'Masters', 'Progress', 'Community', 'Settings'],
      keyInteractions: ['Say teach me X to start', 'Pinch to pause master', 'Mirror mode for lefties', 'Request coach for live feedback', 'Share progress with tutor']
    },
    businessModel: {
      revenue: ['Consumer subscription at $24.99 per month for all skills', 'Master revenue share at 30 percent of their lessons', 'Enterprise training at $150 per employee per year', 'Pro skills like surgery at $499 per specialty'],
      pricing: 'Free intro skill, paid for full library',
      unitEconomics: 'Gross margin 62 percent after master revenue share, 2.5 percent churn, 15 month payback'
    },
    gtm: {
      phases: ['Year 1: Music and cooking vertical launch', 'Year 2: Craft and trades expansion', 'Year 3: Medical and surgical specialty', 'Year 4: Enterprise and education'],
      channels: ['YouTube and TikTok creator partnerships', 'Music schools and culinary academies', 'Medical CME partnerships', 'Corporate L and D departments']
    },
    competitive: [
      { name: 'MasterClass', strength: 'Expert brand and content', weakness: 'Passive video, not embodied' },
      { name: 'Yousician', strength: 'Music learning with feedback', weakness: 'Phone bound, no hand overlay' },
      { name: 'Osso VR', strength: 'Surgical training in VR', weakness: 'Vertical only, enterprise focused' },
      { name: 'Apple Fitness', strength: 'Wearable exercise coaching', weakness: 'Limited to fitness, no skill transfer' }
    ],
    financial: {
      projections: [
        { year: 'Y1', revenue: 3, users: 15, expenses: 10 },
        { year: 'Y2', revenue: 22, users: 100, expenses: 24 },
        { year: 'Y3', revenue: 85, users: 380, expenses: 62 },
        { year: 'Y4', revenue: 210, users: 820, expenses: 125 },
        { year: 'Y5', revenue: 420, users: 1600, expenses: 220 }
      ],
      keyMetrics: { cac: '$28', ltv: '$520', arpu: '$280', burn: '$1.8M per month' }
    },
    risks: [
      { risk: 'Poor motion capture leads to wrong teaching', severity: 'High', mitigation: 'Expert review board, clinical trials for medical skills, community correction system' },
      { risk: 'Repetitive strain from long sessions', severity: 'Medium', mitigation: 'Built in rest reminders, posture alerts, ergonomic coaching' },
      { risk: 'Master exclusivity conflicts', severity: 'Medium', mitigation: 'Clear revenue share contracts, time limited exclusives, rising pool of masters' },
      { risk: 'Platform fragmentation across glasses brands', severity: 'Medium', mitigation: 'Invest in WebXR and OpenXR, abstract hand tracking behind common layer' }
    ]
  },
  {
    id: 'quiet-world',
    num: '04',
    name: 'Quiet World',
    tagline: 'Filter out reality, find your focus',
    category: 'Focus and Mental Health',
    color: '#DC2626',
    bgColor: '#FEF2F2',
    feasibility: 58,
    timeToMarket: '36 to 48 months',
    marketSize: '$22B by 2032',
    targetUsers: 'ADHD, autism, anxiety, deep workers',
    vision: 'Quiet World is a selective reality filter for minds that get overwhelmed. Busy visual scenes get simplified. Crowds blur. Ads fade. Signs quiet down. Only what matters stays sharp. It is not about adding to your attention. It is about removing noise so you can finally think, rest, and be present.',
    problem: 'One in five people live with ADHD, autism, or chronic anxiety. Modern cities and workplaces overload their senses. Noise cancelling headphones exist for sound. Nothing exists for visual overload. Millions of people are exhausted by environments that most ignore.',
    feasibilityCheck: [
      { aspect: 'Selective pixel dimming', status: 'developing', note: 'Needs next gen waveguide with addressable pixels. 3 to 4 years out' },
      { aspect: 'Scene understanding', status: 'ready', note: 'Segment Anything and object detection are mature' },
      { aspect: 'Real time blur and simplification', status: 'developing', note: 'Compute intensive, needs new silicon' },
      { aspect: 'Gaze tracking for focus', status: 'ready', note: 'Apple Vision Pro quality available on small form factor' },
      { aspect: 'Clinical efficacy evidence', status: 'developing', note: 'Needs peer reviewed studies with neurodivergent users' },
      { aspect: 'Outdoor light levels', status: 'blocked', note: 'Current waveguides struggle in direct sunlight' }
    ],
    implementation: [
      { phase: 'Phase 1 - Research', timeline: 'Months 1 to 12', milestones: ['Partner with ADHD and autism research centers', 'Build scene simplification prototypes', 'Design 10 focus modes', 'Clinical trial design'] },
      { phase: 'Phase 2 - Clinical alpha', timeline: 'Months 13 to 24', milestones: ['200 user clinical study', 'Measure productivity and stress markers', 'Refine per user calibration', 'Develop therapist facing dashboard'] },
      { phase: 'Phase 3 - Beta', timeline: 'Months 25 to 36', milestones: ['Broader rollout via disability advocates', 'Integrate with workplace accommodations', 'Launch with 5 medical partners', 'Add insurance reimbursement path'] },
      { phase: 'Phase 4 - Consumer', timeline: 'Months 37 to 48', milestones: ['Mass market launch', 'Integration with Apple and Meta devices', 'FDA clearance for medical use', 'Global neurodivergent community programs'] }
    ],
    techStack: {
      hardware: ['Next gen waveguide display', 'High frame rate gaze tracking', 'Low latency silicon', 'Tuned ambient light sensor'],
      software: ['Real time scene graph engine', 'Gaze aware compositor', 'Health and clinical dashboard', 'iOS and Android companion apps'],
      ai: ['Segment Anything for scene parsing', 'Custom attention ranking model', 'Per user preference learning', 'Biometric stress detection'],
      data: ['Per user focus profiles', 'Clinical outcome tracking', 'No advertising data ever', 'HIPAA compliant storage for clinical version']
    },
    designProcess: [
      { stage: 'Discovery', activities: ['Work with ADHD, autism, and anxiety communities', 'Co design with neurodivergent designers', 'Study sensory rooms and calming spaces', 'Interview occupational therapists'] },
      { stage: 'Define', activities: ['Sensory load framework', 'Focus mode taxonomy', 'Crisis and escape flows', 'Medical vs lifestyle use cases'] },
      { stage: 'Design', activities: ['Gradient filtering system', 'Attention zones with soft edges', 'Customizable calming patterns', 'Emergency passthrough gestures'] },
      { stage: 'Deliver', activities: ['WCAG and clinical accessibility compliance', 'Motion safety for vestibular conditions', 'Open calibration for atypical brains', 'Tools for therapists to prescribe'] }
    ],
    ia: {
      topLevel: ['Focus Modes', 'Environment Library', 'My Profile', 'Therapist View', 'Settings'],
      keyInteractions: ['Tap to start focus mode', 'Gaze lock on work object', 'Emergency gesture to return', 'Voice to describe current feeling']
    },
    businessModel: {
      revenue: ['Consumer subscription at $19.99 per month', 'Clinical prescription at $79 per month, insurance eligible', 'Enterprise accessibility at $29 per employee per month', 'Education site license for schools'],
      pricing: 'Free trial with 3 focus modes, paid for full library',
      unitEconomics: 'Gross margin 70 percent, low churn due to medical use, 14 month payback'
    },
    gtm: {
      phases: ['Year 1: Clinical partnerships with ADHD and autism centers', 'Year 2: Workplace accommodation programs', 'Year 3: Schools and education market', 'Year 4: Mainstream launch to deep workers'],
      channels: ['Medical professional networks', 'ADA and disability advocates', 'HR and accommodation teams', 'Mental health apps and platforms']
    },
    competitive: [
      { name: 'Apollo Neuro', strength: 'Stress wearable, calming device', weakness: 'No visual filtering' },
      { name: 'Focus at Will', strength: 'Audio focus tool', weakness: 'Sound only, not visual' },
      { name: 'Apple Vision Pro focus modes', strength: 'Enterprise grade platform', weakness: 'Not designed for neurodivergent' },
      { name: 'Loop earplugs', strength: 'Auditory filtering mass market', weakness: 'No visual component' }
    ],
    financial: {
      projections: [
        { year: 'Y1', revenue: 1, users: 4, expenses: 11 },
        { year: 'Y2', revenue: 6, users: 25, expenses: 20 },
        { year: 'Y3', revenue: 28, users: 110, expenses: 48 },
        { year: 'Y4', revenue: 95, users: 340, expenses: 88 },
        { year: 'Y5', revenue: 220, users: 720, expenses: 160 }
      ],
      keyMetrics: { cac: '$62', ltv: '$640', arpu: '$320', burn: '$2.8M per month' }
    },
    risks: [
      { risk: 'Over reliance on filter weakens coping skills', severity: 'Medium', mitigation: 'Graduated use, therapist coaching, built in skill building exercises' },
      { risk: 'Safety issues when filtering real danger', severity: 'High', mitigation: 'Always show urgent signals, vehicle and fire detection, panic gesture' },
      { risk: 'Hardware limitations on current glasses', severity: 'High', mitigation: 'Staged launch as hardware improves, clear expectation setting' },
      { risk: 'Medical liability if users harmed', severity: 'High', mitigation: 'FDA clearance path, clinical trials, physician gated prescription' }
    ]
  },
  {
    id: 'context-engine',
    num: '05',
    name: 'Context Engine',
    tagline: 'The one thing you need, right now',
    category: 'Ambient Intelligence',
    color: '#059669',
    bgColor: '#ECFDF5',
    feasibility: 78,
    timeToMarket: '18 to 30 months',
    marketSize: '$35B by 2030',
    targetUsers: 'Everyone',
    vision: 'Context Engine watches the world around you and shows you only the single most useful thing, at the exact right moment. Walking past a restaurant, you see the one dish people love. Meeting someone, you see their last project. Looking at a painting, you see the one story that unlocks it. This is ambient wisdom. Zero input. Maximum meaning.',
    problem: 'The internet gave us infinite information. The problem now is selection. We drown in reviews, options, and data. What we need is the one right thing, at the right time, in the right context. Current AI gives long answers when we need short insight.',
    feasibilityCheck: [
      { aspect: 'Object and place recognition', status: 'ready', note: 'Google Lens and Apple Visual Intelligence are strong' },
      { aspect: 'Priority ranking AI', status: 'developing', note: 'Context aware ranking is the hardest part. Needs user intent signals' },
      { aspect: 'Low latency retrieval', status: 'ready', note: 'Vector databases and retrieval augmented generation are mature' },
      { aspect: 'Display brevity', status: 'developing', note: 'Needs design discipline to surface one thing, not lists' },
      { aspect: 'Personalization without creep', status: 'developing', note: 'Balance between knowing you and respecting you' },
      { aspect: 'Battery for always on AI', status: 'developing', note: 'Needs efficient models and offload to phone' }
    ],
    implementation: [
      { phase: 'Phase 1 - Core engine', timeline: 'Months 1 to 6', milestones: ['Build context ranking model', 'Define 12 daily contexts', 'Create retrieval pipeline', 'Design single insight UI'] },
      { phase: 'Phase 2 - Vertical beta', timeline: 'Months 7 to 14', milestones: ['Travel and restaurant vertical', 'Partner with Yelp, Michelin, Google Maps', 'Tune relevance with 2000 users', 'Launch in 5 cities'] },
      { phase: 'Phase 3 - Expansion', timeline: 'Months 15 to 22', milestones: ['Add shopping, art, and people contexts', 'Open developer API', 'Integrate with calendar and email', 'Launch globally in 10 languages'] },
      { phase: 'Phase 4 - Ambient AI', timeline: 'Months 23 to 30', milestones: ['Full ambient AI layer', 'Partner with major content owners', 'Launch pro tier for professionals', 'Open data platform for developers'] }
    ],
    techStack: {
      hardware: ['Meta Orion or Apple AI Glasses', 'On device neural engine', 'Low power camera pipeline', 'Audio beamforming for voice'],
      software: ['Swift and Kotlin native apps', 'Rust for low latency core', 'GraphQL federated API', 'Vector database at edge'],
      ai: ['Multimodal LLM for fusion', 'Custom ranking model', 'On device embedding', 'Personalization RL pipeline'],
      data: ['Partner content APIs', 'User preference graph', 'Context history on device', 'Anonymized aggregate trends']
    },
    designProcess: [
      { stage: 'Discovery', activities: ['Ethnography in 8 cities and daily flows', 'Study librarians and concierges for insight framing', 'Map 100 daily context moments', 'Audit existing AI assistants'] },
      { stage: 'Define', activities: ['One insight principle', 'Context taxonomy', 'Trust and personalization boundaries', 'Data and privacy promises'] },
      { stage: 'Design', activities: ['Single insight visual language', 'Motion for graceful arrival and fade', 'Voice and gaze triggers', 'Fallback states for low confidence'] },
      { stage: 'Deliver', activities: ['Design tokens for cross platform', 'Open SDK for third party insights', 'Accessibility for blind and low vision', 'Multi language nuance tuning'] }
    ],
    ia: {
      topLevel: ['Ambient View', 'History', 'Sources', 'Personalization', 'Privacy', 'Settings'],
      keyInteractions: ['Glance to focus an insight', 'Dismiss with a look away', 'Ask for more with voice', 'Save insight for later', 'Share to calendar or notes']
    },
    businessModel: {
      revenue: ['Consumer subscription at $12.99 per month', 'Developer API at $0.002 per context call', 'Enterprise knowledge version at $39 per user per month', 'Partner revenue share with content providers'],
      pricing: 'Free with limited contexts, paid for unlimited',
      unitEconomics: 'Gross margin 65 percent, 4 percent churn, 16 month payback'
    },
    gtm: {
      phases: ['Year 1: Travel and dining verticals', 'Year 2: Shopping and professional networking', 'Year 3: Open API and platform strategy', 'Year 4: Everywhere ambient AI'],
      channels: ['Hardware partnerships with Meta and Apple', 'Developer platform and hackathons', 'Content partnerships with premium publishers', 'Consumer app store and travel partners']
    },
    competitive: [
      { name: 'Google Lens and Gemini', strength: 'Search and AI quality', weakness: 'Phone centric, not ambient' },
      { name: 'Apple Visual Intelligence', strength: 'Device level integration', weakness: 'Early, Apple devices only' },
      { name: 'Rabbit R1 and AI Pin', strength: 'Ambient AI devices', weakness: 'Poor execution, standalone hardware' },
      { name: 'Microsoft Copilot', strength: 'Enterprise context and data', weakness: 'Productivity focused, not ambient' }
    ],
    financial: {
      projections: [
        { year: 'Y1', revenue: 4, users: 25, expenses: 12 },
        { year: 'Y2', revenue: 28, users: 150, expenses: 28 },
        { year: 'Y3', revenue: 110, users: 520, expenses: 72 },
        { year: 'Y4', revenue: 290, users: 1100, expenses: 145 },
        { year: 'Y5', revenue: 580, users: 2100, expenses: 260 }
      ],
      keyMetrics: { cac: '$22', ltv: '$380', arpu: '$155', burn: '$2.4M per month' }
    },
    risks: [
      { risk: 'AI hallucination in public contexts', severity: 'High', mitigation: 'Source attribution, confidence scores, fallback to search' },
      { risk: 'Content partner disputes', severity: 'Medium', mitigation: 'Clear revenue share, opt in data, fair use framework' },
      { risk: 'User dependence weakens curiosity', severity: 'Low', mitigation: 'Learning mode, optional deeper dives, curiosity prompts' },
      { risk: 'Privacy concerns with always on camera', severity: 'High', mitigation: 'On device processing, LED indicator, privacy mode gestures' }
    ]
  },
  {
    id: 'the-briefing',
    num: '06',
    name: 'The Briefing',
    tagline: 'Never walk into a room unprepared',
    category: 'Social Intelligence',
    color: '#EA580C',
    bgColor: '#FFF7ED',
    feasibility: 55,
    timeToMarket: '30 to 48 months',
    marketSize: '$15B by 2032',
    targetUsers: 'Leaders, sales, networkers, introverts',
    vision: 'The Briefing gives you a 3 second whisper before every interaction. Who the person is, what they care about, your last conversation, a shared connection, and their current mood signal. It is like having a brilliant chief of staff in your ear. For introverts it is a superpower. For leaders it is a force multiplier.',
    problem: 'Networking events, conferences, and leadership moments require remembering dozens of people. Most of us forget names within 60 seconds. We miss shared history, miss context, and waste relationships. Existing CRM tools require active lookup. We need context that arrives before we speak.',
    feasibilityCheck: [
      { aspect: 'Face recognition tech', status: 'ready', note: 'Mature and accurate, but legally restricted in many states' },
      { aspect: 'Contact and history graph', status: 'ready', note: 'LinkedIn, Outlook, and CRM integrations ready' },
      { aspect: 'Real time brief generation', status: 'ready', note: 'Small LLMs can generate briefs in 500ms' },
      { aspect: 'Legal compliance', status: 'blocked', note: 'Illinois BIPA, EU GDPR, and 10 other regions restrict face data' },
      { aspect: 'Consent model', status: 'developing', note: 'Needs industry standard for opt in vs opt out' },
      { aspect: 'Social acceptance', status: 'developing', note: 'People may feel surveilled. Trust must be built' }
    ],
    implementation: [
      { phase: 'Phase 1 - Opt in network', timeline: 'Months 1 to 9', milestones: ['Build consent based opt in network', 'Start with business card replacement', 'Design brief UI for glasses', 'Legal clearance in 5 friendly regions'] },
      { phase: 'Phase 2 - Enterprise pilot', timeline: 'Months 10 to 20', milestones: ['Deploy to Fortune 500 sales teams', 'Integrate with Salesforce and HubSpot', 'Refine brief accuracy and tone', 'Add multilingual support'] },
      { phase: 'Phase 3 - Event launch', timeline: 'Months 21 to 32', milestones: ['Partner with major conferences', 'Event based temporary profiles', 'Speed networking mode', 'Launch for consultants and lawyers'] },
      { phase: 'Phase 4 - Consumer', timeline: 'Months 33 to 48', milestones: ['Consumer launch in compliant regions', 'Dating and friendship modes', 'Open professional network', 'International expansion'] }
    ],
    techStack: {
      hardware: ['Meta Orion or Apple Glasses', 'On device vision processing', 'Whisper audio output', 'Discrete haptic tap'],
      software: ['Swift and Kotlin apps', 'CRM integrations via APIs', 'Event management platform APIs', 'Real time notification system'],
      ai: ['Face embedding matching', 'LLM for brief summarization', 'Sentiment detection for mood cue', 'Relationship graph reasoning'],
      data: ['Opt in only face data', 'User controlled sharing graph', 'End to end encrypted briefs', 'Zero raw face data stored']
    },
    designProcess: [
      { stage: 'Discovery', activities: ['Shadow 30 networking events', 'Interview leaders, introverts, and neurodivergent users', 'Study concierge and diplomacy protocols', 'Map privacy fears across generations'] },
      { stage: 'Define', activities: ['Consent first architecture', 'Brief structure and voice tone', 'Privacy gestures and audit', 'Trust and safety frameworks'] },
      { stage: 'Design', activities: ['Brief visual language', 'Audio whisper UX and timing', 'Opt in signaling between users', 'Graceful handling of unknown faces'] },
      { stage: 'Deliver', activities: ['Cross platform consent protocol', 'Multilingual briefs with cultural nuance', 'Accessibility for hearing impaired', 'Emergency privacy override'] }
    ],
    ia: {
      topLevel: ['Live Brief', 'My Network', 'Events', 'Consent Settings', 'History'],
      keyInteractions: ['Gaze at person for brief', 'Whisper for more detail', 'Pinch to save as contact', 'Blink twice to mute briefs', 'Voice to update notes after']
    },
    businessModel: {
      revenue: ['Professional subscription at $29.99 per month', 'Enterprise sales tier at $99 per user per month', 'Event pass at $19.99 per conference', 'Networking platform revenue share'],
      pricing: 'Free tier for basic contacts, paid for full briefing',
      unitEconomics: 'Gross margin 72 percent, 6 percent churn, 20 month payback'
    },
    gtm: {
      phases: ['Year 1: B2B sales and consulting firms', 'Year 2: Conferences and events', 'Year 3: Leadership and executive market', 'Year 4: Consumer launch where legal'],
      channels: ['Sales leadership networks', 'Event organizer partnerships', 'Executive coaching platforms', 'Professional social networks']
    },
    competitive: [
      { name: 'LinkedIn', strength: 'Contact graph and data', weakness: 'Not ambient or real time' },
      { name: 'Salesforce Einstein', strength: 'Sales intelligence', weakness: 'Not on glasses, desktop bound' },
      { name: 'Dotin and Brevy', strength: 'AI meeting prep', weakness: 'Pre meeting only, not live' },
      { name: 'Clearview AI', strength: 'Face recognition scale', weakness: 'Legal issues and limited to law enforcement' }
    ],
    financial: {
      projections: [
        { year: 'Y1', revenue: 2, users: 6, expenses: 10 },
        { year: 'Y2', revenue: 14, users: 45, expenses: 22 },
        { year: 'Y3', revenue: 52, users: 180, expenses: 56 },
        { year: 'Y4', revenue: 140, users: 420, expenses: 105 },
        { year: 'Y5', revenue: 290, users: 780, expenses: 195 }
      ],
      keyMetrics: { cac: '$68', ltv: '$720', arpu: '$360', burn: '$3.0M per month' }
    },
    risks: [
      { risk: 'Legal bans in key regions like EU and Illinois', severity: 'High', mitigation: 'Consent first model, opt in only network, strict geo fencing' },
      { risk: 'Face recognition bias on darker skin tones', severity: 'High', mitigation: 'Diverse training data, third party audits, ongoing bias testing' },
      { risk: 'Social backlash on surveillance', severity: 'High', mitigation: 'Visible LED, consent handshake, clear ethics charter, education campaign' },
      { risk: 'Data breach of professional network', severity: 'High', mitigation: 'End to end encryption, zero knowledge design, bug bounty program' }
    ]
  },
  {
    id: 'time-peel',
    num: '07',
    name: 'Time Peel',
    tagline: 'Scrub through history at any place',
    category: 'Time and Space',
    color: '#0891B2',
    bgColor: '#ECFEFF',
    feasibility: 75,
    timeToMarket: '24 to 30 months',
    marketSize: '$8B by 2030',
    targetUsers: 'Travelers, students, historians, families',
    vision: 'Time Peel lets you look at any place and scroll through time. The Eiffel Tower under construction. Your grandmother\'s village in 1950. Times Square in 1925. Your childhood home before it was torn down. Every place carries layers of human story. We let you walk through them all.',
    problem: 'Places are silent about their past. Most travelers walk past history without seeing it. Students read about the Roman Forum but cannot picture it. Families lose the ability to show their children where their grandparents grew up. We have rich archives and photos, but they are trapped in books and websites.',
    feasibilityCheck: [
      { aspect: 'Visual positioning system', status: 'ready', note: 'Google VPS, Niantic Lightship, Apple ARKit offer centimeter precision' },
      { aspect: 'Historical image archives', status: 'ready', note: 'Getty, Library of Congress, National Geographic have millions of geotagged photos' },
      { aspect: 'AI image to geometry', status: 'developing', note: 'Converting historical 2D photos to 3D scenes is emerging' },
      { aspect: 'Generative historical fill', status: 'developing', note: 'AI can fill gaps but needs historian oversight' },
      { aspect: 'Scale of content', status: 'developing', note: 'Needs crowdsourcing and institutional partnerships' },
      { aspect: 'Battery for AR rendering', status: 'ready', note: 'Manageable with offload to phone' }
    ],
    implementation: [
      { phase: 'Phase 1 - Foundation cities', timeline: 'Months 1 to 8', milestones: ['Partner with 5 major museums and archives', 'Build VPS anchoring pipeline', 'Curate 100 hero locations in 3 cities', 'Design time slider UI'] },
      { phase: 'Phase 2 - Beta rollout', timeline: 'Months 9 to 16', milestones: ['Launch in Paris, Rome, New York', 'Add 1000 locations with historian reviews', 'Community upload with verification', 'School and university pilots'] },
      { phase: 'Phase 3 - Expansion', timeline: 'Months 17 to 24', milestones: ['50 cities globally', 'Personal family history mode', 'Partner with Ancestry and genealogy services', 'Pro historian tier for researchers'] },
      { phase: 'Phase 4 - Global scale', timeline: 'Months 25 to 30', milestones: ['10,000 locations and growing', 'AI generated reconstructions with trust scores', 'Integration with travel apps', 'Educational curriculum partnerships'] }
    ],
    techStack: {
      hardware: ['Meta Orion or Apple AI Glasses', 'GPS and VPS positioning', 'Paired phone for compute', 'High contrast display for outdoor'],
      software: ['Unity for rendering', 'ARKit and ARCore for positioning', 'Custom time slider SDK', 'Content management system for historians'],
      ai: ['Image to 3D reconstruction', 'Historical accuracy verification', 'Natural language tour generation', 'Multi language translation'],
      data: ['Partner archives and museums', 'Community contributions', 'Academic peer review', 'Public domain historical data']
    },
    designProcess: [
      { stage: 'Discovery', activities: ['Travel with tourists in 6 cities', 'Shadow museum tours and history teachers', 'Interview family historians', 'Study how cultures honor ancestors and places'] },
      { stage: 'Define', activities: ['Time navigation principles', 'Accuracy and trust framework', 'Education vs tourism vs personal use', 'Emotional design for ancestral moments'] },
      { stage: 'Design', activities: ['Time scrubber with haptic feedback', 'Ghost rendering for missing data', 'Narrative voice over system', 'Shared family memory mode'] },
      { stage: 'Deliver', activities: ['Cross platform time protocol', 'Accessibility with audio description', 'Offline mode for remote areas', 'Tools for historians to publish content'] }
    ],
    ia: {
      topLevel: ['Explore', 'My Family', 'Saved Places', 'Tours', 'Community', 'Settings'],
      keyInteractions: ['Gaze at building to unlock time slider', 'Pinch to scrub decades', 'Voice to ask about moment', 'Save to family timeline', 'Share with loved ones']
    },
    businessModel: {
      revenue: ['Consumer subscription at $9.99 per month', 'Tourist day pass at $4.99 per city', 'Education license at $5 per student per year', 'Museum partnership revenue share'],
      pricing: 'Free for 10 locations, paid for full library',
      unitEconomics: 'Gross margin 68 percent, 5 percent churn, 12 month payback'
    },
    gtm: {
      phases: ['Year 1: Tourist cities and museums', 'Year 2: Schools and universities', 'Year 3: Family and ancestry market', 'Year 4: Global with local language content'],
      channels: ['Tourism boards and hotel partnerships', 'Museum networks', 'Ancestry and genealogy platforms', 'Education curriculum partners']
    },
    competitive: [
      { name: 'Google Arts and Culture', strength: 'Content and brand', weakness: 'Screen based, not spatial' },
      { name: 'Niantic and Pokemon Go', strength: 'AR location scale', weakness: 'Gaming focused, not historical' },
      { name: 'TimeLooper', strength: 'VR history experiences', weakness: 'VR room based, not outdoor' },
      { name: 'Apple Maps Look Around', strength: 'Street view depth', weakness: 'Present day only' }
    ],
    financial: {
      projections: [
        { year: 'Y1', revenue: 1, users: 8, expenses: 8 },
        { year: 'Y2', revenue: 9, users: 70, expenses: 18 },
        { year: 'Y3', revenue: 38, users: 280, expenses: 45 },
        { year: 'Y4', revenue: 110, users: 720, expenses: 88 },
        { year: 'Y5', revenue: 240, users: 1450, expenses: 160 }
      ],
      keyMetrics: { cac: '$18', ltv: '$180', arpu: '$96', burn: '$1.5M per month' }
    },
    risks: [
      { risk: 'Historical inaccuracy or bias', severity: 'High', mitigation: 'Academic review board, trust scoring, clear sourcing for each scene' },
      { risk: 'Cultural sensitivity around colonial or traumatic history', severity: 'High', mitigation: 'Local community input, content warnings, multiple perspective views' },
      { risk: 'Rights disputes over archive content', severity: 'Medium', mitigation: 'Clear licensing, revenue share, work with rights holders from day one' },
      { risk: 'AI generated content mistaken for fact', severity: 'High', mitigation: 'Clear visual labels for generated vs archival content, trust scores visible' }
    ]
  },
  {
    id: 'body-budget',
    num: '08',
    name: 'Body Budget',
    tagline: 'Your energy and stress, live in your view',
    category: 'Health and Body',
    color: '#9333EA',
    bgColor: '#FAF5FF',
    feasibility: 70,
    timeToMarket: '24 to 36 months',
    marketSize: '$45B by 2030',
    targetUsers: 'Everyone, starting with knowledge workers',
    vision: 'Body Budget makes your body\'s signals visible to you. A gentle light in the corner of your vision shows your current stress, energy, and recovery. It shifts softly through colors, from calm green to tired amber. It suggests a walk, a breath, a sip of water. Your body has always been talking. Now you can finally hear it.',
    problem: 'We live in a world that rewards pushing past our limits. Burnout, chronic stress, and exhaustion are epidemic. Wearables give us numbers, but numbers on a wrist are easy to ignore. We need signals that live in our vision, all day, like a kind voice reminding us to care for ourselves.',
    feasibilityCheck: [
      { aspect: 'Biometric sensors in glasses', status: 'developing', note: 'Limited today. Apple and Meta have patents for pulse, breath, and skin temp' },
      { aspect: 'Pairing with watch and ring', status: 'ready', note: 'Apple Watch, Oura, and Whoop offer rich biometric data' },
      { aspect: 'Ambient HUD design', status: 'ready', note: 'Subtle peripheral UI is a solved design problem' },
      { aspect: 'Stress prediction ML', status: 'ready', note: 'HRV and skin conductance models are mature' },
      { aspect: 'Battery for always on', status: 'developing', note: 'Needs efficient sensor fusion and offload' },
      { aspect: 'Medical accuracy for claims', status: 'developing', note: 'Consumer grade for now, medical claims need clearance' }
    ],
    implementation: [
      { phase: 'Phase 1 - Wearable integration', timeline: 'Months 1 to 6', milestones: ['Partner with Apple Watch, Oura, Whoop', 'Build sensor fusion pipeline', 'Design ambient HUD system', '50 person alpha'] },
      { phase: 'Phase 2 - Nudge engine', timeline: 'Months 7 to 14', milestones: ['Build personalized nudge AI', '500 user beta', 'Behavioral science partnership', 'Integrate with calendar for context'] },
      { phase: 'Phase 3 - Consumer launch', timeline: 'Months 15 to 24', milestones: ['Public release on Apple and Meta', 'Workplace wellness partnerships', 'Insurance partnerships', 'Global availability'] },
      { phase: 'Phase 4 - Medical', timeline: 'Months 25 to 36', milestones: ['Clinical version for stress disorders', 'FDA clearance for medical claims', 'Integration with tele health', 'Population health partnerships'] }
    ],
    techStack: {
      hardware: ['Apple AI Glasses or Meta Orion', 'Paired Apple Watch, Oura, or Whoop', 'Ambient light sensor', 'Gaze tracking for fatigue'],
      software: ['HealthKit and Health Connect integration', 'Native health dashboards', 'Nudge timing engine', 'Privacy first health sync'],
      ai: ['Stress prediction from HRV', 'Fatigue detection from gaze', 'Personalized nudge RL', 'Circadian rhythm modeling'],
      data: ['HIPAA compliant health storage', 'On device first processing', 'Aggregated anonymous insights', 'User owned health graph']
    },
    designProcess: [
      { stage: 'Discovery', activities: ['Interview knowledge workers about energy', 'Work with sleep and stress researchers', 'Study meditation and yoga traditions', 'Audit existing wellness apps'] },
      { stage: 'Define', activities: ['Ambient design principles', 'Nudge timing and tone framework', 'Health metric hierarchy', 'Intervention vs observation balance'] },
      { stage: 'Design', activities: ['Color system for body states', 'Motion for gentle transitions', 'Audio nudges for eyes free mode', 'Dashboard for daily and weekly review'] },
      { stage: 'Deliver', activities: ['Cross platform health token system', 'Accessibility for chronic conditions', 'Multilingual wellness language', 'Therapist and coach tools'] }
    ],
    ia: {
      topLevel: ['Live View', 'My Day', 'Weekly Insights', 'Nudges', 'Health Graph', 'Settings'],
      keyInteractions: ['Glance at corner for current state', 'Voice to log a feeling', 'Pinch to snooze a nudge', 'Say explain to learn about a signal']
    },
    businessModel: {
      revenue: ['Consumer subscription at $14.99 per month', 'Family plan at $24.99 per month for 5', 'Enterprise wellness at $35 per employee per month', 'Clinical version at $99 per month'],
      pricing: 'Free basic, paid for personalized coaching',
      unitEconomics: 'Gross margin 76 percent, 3.5 percent churn, 14 month payback'
    },
    gtm: {
      phases: ['Year 1: Knowledge workers via productivity communities', 'Year 2: Corporate wellness programs', 'Year 3: Consumer via health partnerships', 'Year 4: Clinical and medical market'],
      channels: ['Corporate wellness leaders', 'Fitness and wearable brands', 'Therapist and coach networks', 'Insurance and health partners']
    },
    competitive: [
      { name: 'Apple Health', strength: 'Hardware and data integration', weakness: 'Phone bound, not ambient in view' },
      { name: 'Oura Ring', strength: 'Sleep and recovery data', weakness: 'No display, no real time nudges' },
      { name: 'Whoop', strength: 'Athlete focused insights', weakness: 'Subscription cost, niche' },
      { name: 'Calm and Headspace', strength: 'Meditation content', weakness: 'App based, not ambient' }
    ],
    financial: {
      projections: [
        { year: 'Y1', revenue: 3, users: 18, expenses: 11 },
        { year: 'Y2', revenue: 22, users: 125, expenses: 26 },
        { year: 'Y3', revenue: 90, users: 500, expenses: 62 },
        { year: 'Y4', revenue: 235, users: 1200, expenses: 130 },
        { year: 'Y5', revenue: 480, users: 2300, expenses: 240 }
      ],
      keyMetrics: { cac: '$32', ltv: '$420', arpu: '$175', burn: '$2.2M per month' }
    },
    risks: [
      { risk: 'False medical claims or liability', severity: 'High', mitigation: 'Clear consumer positioning, FDA path for medical version, medical advisory board' },
      { risk: 'Over reliance and health anxiety', severity: 'Medium', mitigation: 'Rest mode, gentle tone, optional invisibility, behavioral expert design review' },
      { risk: 'Biometric data breach', severity: 'High', mitigation: 'On device first, end to end encryption, HIPAA compliance, zero knowledge sync' },
      { risk: 'Sensor limitations on current hardware', severity: 'Medium', mitigation: 'Pair with watch and ring for accurate data, staged feature rollout' }
    ]
  },
  {
    id: 'dream-draft',
    num: '09',
    name: 'Dream Draft',
    tagline: 'Speak your ideas, see them in space',
    category: 'Creative Intelligence',
    color: '#C2410C',
    bgColor: '#FFF7ED',
    feasibility: 62,
    timeToMarket: '24 to 36 months',
    marketSize: '$20B by 2032',
    targetUsers: 'Designers, architects, makers, leaders',
    vision: 'Dream Draft turns your voice into a design tool. Speak a concept, see it render in 3D in front of you. Walk around it. Resize it. Refine it. Architects plan buildings on empty land. Designers test ideas in real rooms. Product managers map flows on real walls. Creation happens at the speed of thought.',
    problem: 'Creative work is slow because ideas must pass through tools. Sketching, Figma, CAD, prototypes. Each tool loses something in translation. For non designers, these tools are a wall. We need a bridge between imagination and form that is as fast as language.',
    feasibilityCheck: [
      { aspect: 'Voice to 3D AI', status: 'developing', note: 'Stable Diffusion 3D and Luma AI are early but promising' },
      { aspect: 'Spatial rendering on glasses', status: 'ready', note: 'Apple Vision Pro and Meta Orion can handle complex 3D' },
      { aspect: 'Real time scene anchoring', status: 'ready', note: 'ARKit and ARCore offer persistent spatial anchors' },
      { aspect: 'Fine grained voice control', status: 'developing', note: 'Needs better LLM understanding of design intent' },
      { aspect: 'Export to design tools', status: 'developing', note: 'Figma, Sketch, Blender APIs exist but need standardization' },
      { aspect: 'Collaboration in shared space', status: 'developing', note: 'Co presence with multiple users is complex' }
    ],
    implementation: [
      { phase: 'Phase 1 - Voice to form', timeline: 'Months 1 to 8', milestones: ['Train custom voice to 3D model', 'Build spatial anchoring system', 'Design voice command grammar', '200 designer alpha'] },
      { phase: 'Phase 2 - Refinement', timeline: 'Months 9 to 16', milestones: ['Add manipulation gestures', 'Integrate with Figma, Sketch, Blender', 'Build style and mood library', 'Multi user collaboration beta'] },
      { phase: 'Phase 3 - Vertical launches', timeline: 'Months 17 to 26', milestones: ['Architecture and interior design vertical', 'Product design workflow', 'Education market entry', 'Marketplace of templates'] },
      { phase: 'Phase 4 - Platform', timeline: 'Months 27 to 36', milestones: ['Open creation SDK', 'Enterprise design teams', 'AI co creator mode', 'Global language and style support'] }
    ],
    techStack: {
      hardware: ['Apple Vision Pro or Meta Orion', 'Spatial microphone array', 'Hand and gaze tracking', 'Haptic controller optional'],
      software: ['Unity and Unreal engines', 'WebXR for collaboration', 'Design tool APIs (Figma, Sketch, CAD)', 'Cloud render fallback'],
      ai: ['Text to 3D generative models', 'Intent understanding LLM', 'Style transfer networks', 'Spatial reasoning AI'],
      data: ['User creation library', 'Template marketplace', 'Collaboration history', 'Anonymous style learning']
    },
    designProcess: [
      { stage: 'Discovery', activities: ['Shadow designers, architects, PMs', 'Interview non designers who struggle with tools', 'Study sketching and thinking patterns', 'Audit Figma and CAD workflows'] },
      { stage: 'Define', activities: ['Voice grammar for creation', 'Spatial interaction patterns', 'Collaboration protocol', 'Export and interoperability'] },
      { stage: 'Design', activities: ['3D object manipulation UX', 'Scene anchoring and persistence', 'Style and mood picker', 'Undo and version history in 3D'] },
      { stage: 'Deliver', activities: ['SDK for design tool integration', 'Accessibility for voice only users', 'Multilingual design grammar', 'Education tools for teachers'] }
    ],
    ia: {
      topLevel: ['Create', 'My Scenes', 'Templates', 'Collaborate', 'Export', 'Settings'],
      keyInteractions: ['Voice to create new object', 'Pinch to resize', 'Drag to move', 'Say undo to revert', 'Voice invite for collaboration']
    },
    businessModel: {
      revenue: ['Pro subscription at $29.99 per month', 'Team plan at $49 per user per month', 'Enterprise at $99 per user per month', 'Template marketplace revenue share'],
      pricing: 'Free with 3 scenes, paid for unlimited and export',
      unitEconomics: 'Gross margin 70 percent, 4 percent churn, 18 month payback'
    },
    gtm: {
      phases: ['Year 1: Design and architecture studios', 'Year 2: Product design and marketing teams', 'Year 3: Education and training', 'Year 4: Consumer creativity market'],
      channels: ['Design conferences and communities', 'AEC and architecture firms', 'Design tool integrations', 'Creator and maker communities']
    },
    competitive: [
      { name: 'Gravity Sketch', strength: 'VR design tool', weakness: 'VR bound, not ambient' },
      { name: 'Shapr3D', strength: 'iPad CAD', weakness: 'Screen based, not spatial' },
      { name: 'Luma AI', strength: 'Text to 3D generation', weakness: 'No spatial creation workflow' },
      { name: 'Figma and Adobe', strength: 'Design market leaders', weakness: '2D first, slow to spatial' }
    ],
    financial: {
      projections: [
        { year: 'Y1', revenue: 2, users: 6, expenses: 11 },
        { year: 'Y2', revenue: 14, users: 42, expenses: 24 },
        { year: 'Y3', revenue: 58, users: 160, expenses: 58 },
        { year: 'Y4', revenue: 155, users: 420, expenses: 115 },
        { year: 'Y5', revenue: 320, users: 820, expenses: 210 }
      ],
      keyMetrics: { cac: '$45', ltv: '$580', arpu: '$340', burn: '$2.5M per month' }
    },
    risks: [
      { risk: 'Voice to 3D quality not good enough', severity: 'High', mitigation: 'Human in the loop refinement, template library, iterative generation' },
      { risk: 'Professional designers reject AI tools', severity: 'Medium', mitigation: 'Position as augmentation, not replacement, partner with design leaders' },
      { risk: 'IP disputes over generated designs', severity: 'Medium', mitigation: 'Clear ownership terms, style licensing, original training data' },
      { risk: 'High compute costs for rendering', severity: 'Medium', mitigation: 'Edge and cloud hybrid, efficient models, tiered pricing' }
    ]
  },
  {
    id: 'invisible-together',
    num: '10',
    name: 'Invisible Together',
    tagline: 'Share your view with anyone, anywhere',
    category: 'Presence and Connection',
    color: '#0D9488',
    bgColor: '#F0FDFA',
    feasibility: 60,
    timeToMarket: '30 to 48 months',
    marketSize: '$30B by 2032',
    targetUsers: 'Families, remote workers, medical, military',
    vision: 'Invisible Together creates real shared presence across any distance. A grandparent watches their grandchild\'s first steps from another country, as if in the room. A surgeon is guided through a procedure by a mentor 10,000 miles away. Couples separated by work take the same evening walk. It does not simulate presence. It creates it.',
    problem: 'Video calls feel flat. They show faces, not contexts. The world is more remote than ever, but our tools for shared experience are still 2D boxes on a screen. Distance should not mean absence. We need tools that let us be in two places at once, fully, with our eyes and our hearts.',
    feasibilityCheck: [
      { aspect: 'Low latency 5G and 6G', status: 'developing', note: '5G sufficient for basic view sharing, 6G needed for true co presence' },
      { aspect: 'Spatial video encoding', status: 'ready', note: 'Apple Vision Pro has spatial video format' },
      { aspect: 'Bi directional AR overlay', status: 'developing', note: 'Drawing on remote view is emerging' },
      { aspect: 'Cross platform standards', status: 'developing', note: 'Needs industry standard for spatial calls' },
      { aspect: 'Bandwidth for mass adoption', status: 'developing', note: 'Current networks strain at scale' },
      { aspect: 'Privacy for shared view', status: 'developing', note: 'Needs clear consent model for what is shared' }
    ],
    implementation: [
      { phase: 'Phase 1 - Foundation', timeline: 'Months 1 to 10', milestones: ['Build spatial call protocol', 'Partner with carriers for QoS', 'Design shared view UI', 'Alpha with 100 families'] },
      { phase: 'Phase 2 - Specialized use', timeline: 'Months 11 to 22', milestones: ['Medical mentorship pilot', 'Remote field service vertical', 'Education and tutoring beta', 'International family beta'] },
      { phase: 'Phase 3 - Consumer', timeline: 'Months 23 to 34', milestones: ['Public launch on Meta and Apple', 'Integration with FaceTime and WhatsApp', 'Group spatial calls', 'Global availability'] },
      { phase: 'Phase 4 - Ubiquity', timeline: 'Months 35 to 48', milestones: ['Standards body membership', 'Interop with Zoom, Teams, Google Meet', 'Enterprise field services', '5G and 6G global rollout'] }
    ],
    techStack: {
      hardware: ['Meta Orion or Apple AI Glasses', '5G mmWave or 6G radios', 'Spatial audio system', 'Haptic feedback optional'],
      software: ['WebRTC spatial extensions', 'Custom low latency protocol', 'Cross platform clients', 'Cloud relay infrastructure'],
      ai: ['Real time scene compression', 'Focus based bandwidth allocation', 'Translation and transcription', 'Emotion and presence cues'],
      data: ['End to end encrypted calls', 'Zero recording by default', 'Privacy zones in shared view', 'User controlled retention']
    },
    designProcess: [
      { stage: 'Discovery', activities: ['Interview military and remote families', 'Study long distance couples', 'Shadow medical mentorship', 'Research grief and separation psychology'] },
      { stage: 'Define', activities: ['Shared presence principles', 'Consent and privacy model', 'Call quality hierarchy', 'Grief and celebration support'] },
      { stage: 'Design', activities: ['Bi directional overlay UX', 'Privacy masking for areas', 'Emotional presence cues', 'Group call spatial arrangement'] },
      { stage: 'Deliver', activities: ['Cross platform protocol', 'Accessibility for deaf and blind users', 'Global language support', 'Emergency fallback to voice and video'] }
    ],
    ia: {
      topLevel: ['Calls', 'Contacts', 'Saved Moments', 'Privacy', 'Settings'],
      keyInteractions: ['Voice or gesture to start call', 'Pinch to draw in shared view', 'Privacy gesture to mask area', 'Save moment for family', 'Voice for group invite']
    },
    businessModel: {
      revenue: ['Consumer subscription at $12.99 per month', 'Family plan at $19.99 per month for 6', 'Enterprise field services at $89 per user per month', 'Medical mentorship at $199 per session'],
      pricing: 'Free 10 minutes per day, paid for unlimited',
      unitEconomics: 'Gross margin 58 percent after bandwidth, 3 percent churn, 20 month payback'
    },
    gtm: {
      phases: ['Year 1: Military families and medical pilot', 'Year 2: Enterprise field services', 'Year 3: Consumer via carrier partnerships', 'Year 4: Global ubiquity with standards'],
      channels: ['Carrier and telecom partnerships', 'Military family support networks', 'Medical training institutions', 'Consumer launches with hardware makers']
    },
    competitive: [
      { name: 'Apple FaceTime', strength: 'Device ecosystem', weakness: 'Not truly spatial yet' },
      { name: 'Meta Horizon', strength: 'VR social scale', weakness: 'Avatar based, not real view' },
      { name: 'Microsoft Teams Rooms', strength: 'Enterprise reach', weakness: 'Meeting room focused' },
      { name: 'Zoom and Google Meet', strength: 'Market leaders', weakness: '2D screen based' }
    ],
    financial: {
      projections: [
        { year: 'Y1', revenue: 1, users: 8, expenses: 12 },
        { year: 'Y2', revenue: 10, users: 75, expenses: 22 },
        { year: 'Y3', revenue: 52, users: 320, expenses: 58 },
        { year: 'Y4', revenue: 165, users: 850, expenses: 125 },
        { year: 'Y5', revenue: 380, users: 1700, expenses: 240 }
      ],
      keyMetrics: { cac: '$25', ltv: '$260', arpu: '$135', burn: '$2.8M per month' }
    },
    risks: [
      { risk: 'Bandwidth and latency in global markets', severity: 'High', mitigation: 'Adaptive quality, edge servers, 5G carrier deals' },
      { risk: 'Privacy violation if calls reveal sensitive areas', severity: 'High', mitigation: 'Privacy zones, blur controls, visible recording indicators' },
      { risk: 'Dependence on hardware rollout', severity: 'Medium', mitigation: 'Cross platform from day one, fallback to phone and tablet' },
      { risk: 'Emotional impact of shared bad news', severity: 'Medium', mitigation: 'Crisis support, counseling integration, clear consent for sensitive moments' }
    ]
  }
];
