export const BRAND_ASSETS = {
  logo: '/assets/aistudio/b70db4f7-1081-4059-b0fe-c80d96a76887_removalai_preview_3b9b2d43.png',
  portrait: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_1.36.31_PM_c8bc2e92.jpeg',
  studio: '/assets/aistudio/chanu.jpg_e45415af.jpeg',
} as const;

export const CONTACT = {
  name: 'Chanu SK',
  title: 'SAP Certified Project Manager & Corporate Trainer',
  experience: '14+ Years',
  website: 'www.chanusk.in',
  whatsappDisplay: '+91 9014791883',
  whatsappNumber: '919014791883',
  designerCredit: 'Babji Shaik',
  designerPhone: '9848533345',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  category: 'demo' | 'mock' | 'story';
  subtitle: string;
  url: string;
  durationLabel?: string;
}

export interface SapCourse {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  trackType: string;
  languages: string;
  summary: string;
  idealFor: string;
  highlights: string[];
  syllabusModules: {
    moduleName: string;
    details: string;
  }[];
  demoVideos: VideoItem[];
}

export const DEMO_VIDEOS: VideoItem[] = [
  {
    id: 'demo-fico',
    youtubeId: '2DvrTfKcLtM',
    title: 'SAP S/4HANA Finance / FICO Demo',
    category: 'demo',
    subtitle: 'Universal Journal, New GL, AP/AR & Real-Time Project Flow',
    url: 'https://youtu.be/2DvrTfKcLtM?si=P2zNwGojZ1Q-obG8',
  },
  {
    id: 'demo-mm',
    youtubeId: 'Aj6veCsxKcw',
    title: 'SAP S/4HANA MM Demo',
    category: 'demo',
    subtitle: 'Procure-to-Pay Cycle, Pricing Procedure & FI-MM Integration',
    url: 'https://youtu.be/Aj6veCsxKcw?si=JeomL3EOcDvNTgGj',
  },
  {
    id: 'demo-sd',
    youtubeId: 'LtgYNPXy_j4',
    title: 'SAP S/4HANA SD Demo',
    category: 'demo',
    subtitle: 'Order-to-Cash, Pricing Conditions, Shipping & Billing',
    url: 'https://youtu.be/LtgYNPXy_j4?si=oatzrI2ioPxSKSN0',
  },
  {
    id: 'demo-ps',
    youtubeId: 'dWw0uoKeMV4',
    title: 'SAP S/4HANA PS Demo',
    category: 'demo',
    subtitle: 'WBS Structures, Cost Planning, Budgeting & Settlement',
    url: 'https://youtu.be/dWw0uoKeMV4?si=0bYwEhWqjssmo3zq',
  },
  {
    id: 'demo-r2r',
    youtubeId: 'k5ZEd4-Zt0o',
    title: 'SAP End-User R2R Demo',
    category: 'demo',
    subtitle: 'Record-to-Report Daily Journal, Reconciliation & Closing',
    url: 'https://youtu.be/k5ZEd4-Zt0o?si=EqIey39QK2_U3vC2',
  },
  {
    id: 'demo-p2p',
    youtubeId: 'doYA__KkfNY',
    title: 'SAP End-User P2P Demo',
    category: 'demo',
    subtitle: 'Procure-to-Pay Purchase Orders, GRN, MIRO & Vendor Clearing',
    url: 'https://youtu.be/doYA__KkfNY?si=d2tvYGT2dUKzmYgL',
  },
  {
    id: 'demo-o2c',
    youtubeId: 'PrXKE8ZjqK8',
    title: 'SAP End-User O2C Demo',
    category: 'demo',
    subtitle: 'Order-to-Cash Sales Orders, Delivery, Billing & Receipts',
    url: 'https://youtu.be/PrXKE8ZjqK8?si=OAnetV67XioYd3wA',
  },
];

export const JOURNEY_VIDEO: VideoItem = {
  id: 'army-to-sap',
  youtubeId: 'vbv6J5y_kys',
  title: 'My Journey from Indian Army to SAP Real-Time Trainer',
  category: 'story',
  subtitle: 'Discipline, career transition, enterprise SAP leadership & mentoring 59.5K+ learners',
  url: 'https://youtu.be/vbv6J5y_kys?si=1W7gB713FeNFQE1u',
};

export const MOCK_INTERVIEW_VIDEOS: VideoItem[] = [
  {
    id: 'mock-1',
    youtubeId: 'p3qaIH6vxFU',
    title: 'SAP S/4HANA Real-Time Mock Interview — Session 01',
    category: 'mock',
    subtitle: 'Scenario-based FICO troubleshooting & real-time client tickets',
    url: 'https://youtu.be/p3qaIH6vxFU?si=9pgWzRjwtMhL9R3r',
  },
  {
    id: 'mock-2',
    youtubeId: 'p04i8vNRYYU',
    title: 'SAP S/4HANA Real-Time Mock Interview — Session 02',
    category: 'mock',
    subtitle: 'Implementation lifecycle, configuration logic & interview evaluation',
    url: 'https://youtu.be/p04i8vNRYYU?si=KMN8IHRSaKt0QlNC',
  },
  {
    id: 'mock-3',
    youtubeId: 'PM5bRZcXybM',
    title: 'SAP S/4HANA Real-Time Mock Interview — Session 03',
    category: 'mock',
    subtitle: 'Integration checkpoints across FI-MM, FI-SD, and Universal Journal',
    url: 'https://youtu.be/PM5bRZcXybM?si=gjs2MzSqkmw3hwxJ',
  },
  {
    id: 'mock-4',
    youtubeId: 'ZsFQhkPRCUQ',
    title: 'SAP S/4HANA Real-Time Mock Interview — Session 04',
    category: 'mock',
    subtitle: 'Confidence coaching, project explanation & technical Q&A review',
    url: 'https://youtu.be/ZsFQhkPRCUQ?si=KJzmmiu8Os2vuH4G',
  },
];

export const INTERVIEW_WORKSHOP_PLAYLIST = {
  title: 'SAP S/4HANA Finance Interview Workshop Training by Chanu SK',
  subtitle: 'Structured playlist covering real-time interview scenarios, resume walkthroughs, and project Q&A.',
  url: 'https://www.youtube.com/playlist?list=PL53U6PgNnODvPsy8Jw26xufmSw6xwayvP',
};

export const YOUTUBE_CHANNELS = [
  {
    id: 'telugu',
    name: 'Chanu SK',
    language: 'Telugu Channel',
    subscribers: '57K+',
    description:
      'Real-time SAP S/4HANA concepts, implementation walkthroughs, career roadmaps, and mock interviews explained clearly in Telugu.',
    url: 'https://www.youtube.com/channel/UCPR9FMvrH5s-XSlgJjqipkQ',
    ctaLabel: 'Visit Telugu Channel (57K+)',
    highlights: ['Real-time project scenarios in Telugu', 'Career switch & fresher roadmaps', 'Live mock interview breakdowns'],
  },
  {
    id: 'english',
    name: 'Chanu sk info tech',
    language: 'English Channel',
    subscribers: '2.5K+',
    description:
      'In-depth SAP S/4HANA FICO configuration, end-to-end integration cycles, and corporate interview preparation delivered in English.',
    url: 'https://www.youtube.com/@saps4hanafico_trainings',
    ctaLabel: 'Visit English Channel (2.5K+)',
    highlights: ['SAP S/4HANA FICO configuration deep dives', 'End-to-end FI-MM & FI-SD scenarios', 'Global corporate interview preparation'],
  },
] as const;

export const SAP_COURSES: SapCourse[] = [
  {
    id: 'sap-fico',
    number: '01',
    title: 'SAP S/4HANA & FICO',
    shortTitle: 'SAP S/4HANA & FICO',
    trackType: 'Functional Consultant Track',
    languages: 'Telugu & English',
    summary:
      'End-to-end financial accounting and controlling implementation on S/4HANA—from enterprise structure to Universal Journal reporting.',
    idealFor: 'Commerce/Finance graduates, accountants, and aspiring SAP FICO consultants',
    highlights: [
      'Enterprise Structure & Global Settings',
      'General Ledger (New GL) & Universal Journal (ACDOCA)',
      'Accounts Payable (AP) & Accounts Receivable (AR)',
      'Asset Accounting & Bank Accounting (APP / BRS)',
      'Cost Center & Profit Center Accounting',
    ],
    syllabusModules: [
      {
        moduleName: 'Enterprise Structure & Financial Global Settings',
        details: 'Company code definition, fiscal year variants, posting periods, field status groups, and document splitting setup.',
      },
      {
        moduleName: 'General Ledger (New GL) & S/4HANA Universal Journal',
        details: 'Chart of accounts, leading & non-leading ledgers, ACDOCA table architecture, and real-time parallel accounting.',
      },
      {
        moduleName: 'Accounts Payable (AP) & Business Partner Setup',
        details: 'BP vendor integration, automatic payment program (APP), house banks, withholding tax, and vendor reconciliation.',
      },
      {
        moduleName: 'Accounts Receivable (AR) & Dunning',
        details: 'Customer BP master, incoming payments, credit controls, dunning procedures, and cash discount postings.',
      },
      {
        moduleName: 'Asset Accounting & Bank Accounting',
        details: 'Chart of depreciation, asset classes, acquisition, retirement, depreciation runs, and Electronic Bank Statement (EBS).',
      },
      {
        moduleName: 'Controlling: Cost Center & Profit Center Accounting',
        details: 'Controlling area configuration, primary/secondary cost elements, assessments, distributions, and margin analysis.',
      },
    ],
    demoVideos: [DEMO_VIDEOS[0]],
  },
  {
    id: 'sap-mm',
    number: '02',
    title: 'SAP MM (Materials Management)',
    shortTitle: 'SAP MM',
    trackType: 'Supply Chain & Procurement Track',
    languages: 'Telugu & English',
    summary:
      'Complete real-time procurement, inventory operations, pricing determination, and automated FI-MM accounting integration.',
    idealFor: 'Supply chain executives, engineering/business graduates, and ERP professionals',
    highlights: [
      'MM Enterprise Structure & Org Units',
      'Material & Vendor (BP) Master Data',
      'Complete Procure-to-Pay (P2P) Cycle',
      'Pricing Procedure & Release Strategy',
      'Inventory Management, Physical Inventory & FI-MM Integration',
    ],
    syllabusModules: [
      {
        moduleName: 'Enterprise Structure & Master Data',
        details: 'Plants, storage locations, purchasing organizations, material types, and Business Partner vendor configuration.',
      },
      {
        moduleName: 'Procure-to-Pay (P2P) Cycle Execution',
        details: 'Purchase requisition, RFQ, vendor comparison, purchase orders, goods receipt (MIGO), and invoice verification (MIRO).',
      },
      {
        moduleName: 'Pricing Procedure & Condition Technique',
        details: 'Condition types, access sequences, calculation schemas, discounts, freight charges, and tax determination.',
      },
      {
        moduleName: 'Inventory Management & Special Procurement',
        details: 'Movement types, stock transfers, subcontracting, consignment stock, and goods issue workflows.',
      },
      {
        moduleName: 'Physical Inventory Process',
        details: 'Physical inventory document creation, stock counting, recounting, and posting inventory differences.',
      },
      {
        moduleName: 'FI-MM Automatic Account Determination',
        details: 'Valuation classes, OBYC configuration, transaction keys (BSX, WRX, GBB), and real-time GL posting validation.',
      },
    ],
    demoVideos: [DEMO_VIDEOS[1]],
  },
  {
    id: 'sap-sd',
    number: '03',
    title: 'SAP SD (Sales & Distribution)',
    shortTitle: 'SAP SD',
    trackType: 'Order Management & Commercial Track',
    languages: 'Telugu & English',
    summary:
      'Master commercial sales workflows, pricing conditions, credit controls, outbound delivery, billing, and FI-SD revenue integration.',
    idealFor: 'MBA/BBA graduates, sales operations staff, and functional consultant aspirants',
    highlights: [
      'Sales Org Structure & Customer Master',
      'Order-to-Cash (O2C) End-to-End Cycle',
      'Pricing & Condition Technique',
      'Credit Management & Availability Check',
      'Shipping, Billing & FI-SD Integration (VKOA)',
    ],
    syllabusModules: [
      {
        moduleName: 'Sales Enterprise Structure & Customer Master',
        details: 'Sales organizations, distribution channels, divisions, shipping points, and customer Business Partner records.',
      },
      {
        moduleName: 'Order-to-Cash (O2C) Cycle',
        details: 'Inquiry, quotation, sales order processing, item categories, schedule lines, and copy control rules.',
      },
      {
        moduleName: 'Pricing & Condition Technique',
        details: 'Pricing procedures, condition tables, rebates, surcharges, freight, and automatic price determination.',
      },
      {
        moduleName: 'Credit Management',
        details: 'FSCM credit segments, automatic credit checks, blocked order release workflows, and risk categories.',
      },
      {
        moduleName: 'Shipping, Delivery & Billing',
        details: 'Route determination, picking, packing, post goods issue (PGI), billing types, and credit/debit memos.',
      },
      {
        moduleName: 'FI-SD Revenue Account Determination',
        details: 'VKOA configuration, account assignment groups, revenue recognition, and billing-to-accounting postings.',
      },
    ],
    demoVideos: [DEMO_VIDEOS[2]],
  },
  {
    id: 'sap-ps',
    number: '04',
    title: 'SAP PS (Project System)',
    shortTitle: 'SAP PS',
    trackType: 'Enterprise Project Control Track',
    languages: 'Telugu & English',
    summary:
      'Manage large-scale enterprise capital and customer projects—from WBS architecture and budgeting to milestone billing and settlement.',
    idealFor: 'Project engineers, PMO analysts, infrastructure/manufacturing planners, and SAP consultants',
    highlights: [
      'Work Breakdown Structure (WBS) Design',
      'Networks, Activities & Scheduling',
      'Cost Planning, Budgeting & Availability Control',
      'Material & Resource Assignment',
      'Milestone Billing & Period-End Project Settlement',
    ],
    syllabusModules: [
      {
        moduleName: 'Project Structures & Work Breakdown Structure (WBS)',
        details: 'Project coding masks, project profiles, WBS element hierarchies, and operative indicators.',
      },
      {
        moduleName: 'Networks, Activities & Scheduling',
        details: 'Internal, external, and service activities, relationships, critical path scheduling, and confirmations.',
      },
      {
        moduleName: 'Cost Planning & Project Budgeting',
        details: 'Hierarchical and unit cost planning, original budget allocation, supplements, returns, and AVAC tolerance limits.',
      },
      {
        moduleName: 'Material & Resource Assignment',
        details: 'Project stock vs. valuated stock procurement, reservations, purchase requisitions from networks, and work centers.',
      },
      {
        moduleName: 'Revenue Planning & Milestone Billing',
        details: 'Sales order integration with PS, billing plan milestones, and dynamic item processor (DIP) profiles.',
      },
      {
        moduleName: 'Results Analysis & Project Settlement',
        details: 'Settlement profiles, allocation structures, AUC (Asset Under Construction) capitalization, and project closing.',
      },
    ],
    demoVideos: [DEMO_VIDEOS[3]],
  },
  {
    id: 'sap-end-user',
    number: '05',
    title: 'SAP End-User Training (R2R, P2P, O2C)',
    shortTitle: 'SAP End-User (R2R / P2P / O2C)',
    trackType: 'Job-Ready Operations Track',
    languages: 'Telugu & English',
    summary:
      'Hands-on daily SAP ERP transaction execution across Record-to-Report, Procure-to-Pay, and Order-to-Cash for immediate workplace readiness.',
    idealFor: 'B.Com / M.Com / MBA freshers, finance executives, and career switchers targeting MNC operations',
    highlights: [
      'Record-to-Report (R2R): GL Postings, Accruals & Closing',
      'Procure-to-Pay (P2P): PO, GRN, Invoice Verification & Vendor Payments',
      'Order-to-Cash (O2C): Sales Orders, Billing & Customer Clearing',
      'Real-Time SAP T-Codes & Fiori Apps Practice',
      'MNC Resume Structuring & Mock Interview Readiness',
    ],
    syllabusModules: [
      {
        moduleName: 'Record-to-Report (R2R) Daily Execution',
        details: 'GL journal entries (FB50/F-02), park & post workflows, recurring entries, reversals, bank reconciliation, and month-end closing.',
      },
      {
        moduleName: 'Procure-to-Pay (P2P) Operations',
        details: 'Vendor invoice booking (FB60/MIRO), 3-way match handling, debit/credit memos, down payments, and F110 payment runs.',
      },
      {
        moduleName: 'Order-to-Cash (O2C) Operations',
        details: 'Customer invoicing (FB70/VF01), incoming payment clearing (F-28), residual/partial payments, and aging analysis.',
      },
      {
        moduleName: 'Reporting & Practical ERP Navigation',
        details: 'Line item reports (FBL1N, FBL3N, FBL5N), trial balance review, Excel export workflows, and SAP Fiori tiles.',
      },
      {
        moduleName: 'Interview & Workplace Readiness',
        details: 'Real-time MNC ticket scenarios, business process walkthroughs, resume prep, and mock interview practice.',
      },
    ],
    demoVideos: [DEMO_VIDEOS[4], DEMO_VIDEOS[5], DEMO_VIDEOS[6]],
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: string;
  aspect: 'portrait' | 'landscape';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-studio',
    src: BRAND_ASSETS.studio,
    title: 'Chanu SK Info Tech — Live Studio & SAP Curriculum Desk',
    caption:
      'Delivering practical SAP S/4HANA, FICO, MM, SD & PS cohorts from the Chanu SK Info Tech studio with dedicated real-time documentation and YouTube creator milestones.',
    category: 'Training Studio & Milestones',
    aspect: 'landscape',
  },
  {
    id: 'gallery-portrait',
    src: BRAND_ASSETS.portrait,
    title: 'Chanu SK — SAP Certified Project Manager & Lead Mentor',
    caption:
      '14+ years of enterprise SAP project delivery and hands-on corporate mentorship across Telugu and English learner communities.',
    category: 'Mentor Profile',
    aspect: 'portrait',
  },
];
