export type CourseCategory = 'school' | 'college' | 'professional';

export interface CourseProgram {
  id: string;
  category: CourseCategory;
  badge: string;
  title: string;
  levelLabel: string;
  description: string;
  subjects: string[];
  highlights: string[];
  whatsappLabel: string;
  featured?: boolean;
}

export const courseTabs: { id: CourseCategory; label: string; shortLabel: string; count: number }[] = [
  { id: 'school', label: 'Class XI & XII', shortLabel: 'XI & XII', count: 3 },
  { id: 'college', label: 'College (UG/PG)', shortLabel: 'UG / PG', count: 2 },
  { id: 'professional', label: 'CA / CS / CMA Foundation', shortLabel: 'CA / CS / CMA', count: 3 },
];

export const coursePrograms: CourseProgram[] = [
  {
    id: 'xi-xii-commerce',
    category: 'school',
    badge: 'Most Popular • Primary Stream',
    title: 'Class XI & XII — Commerce',
    levelLabel: 'CBSE & CG Board',
    description:
      'Concept-first coaching built to deliver board distinction across Bilaspur’s leading schools, from fundamentals in Class XI to full mock-tested readiness in Class XII.',
    subjects: ['Accountancy', 'Economics', 'Business Studies', 'Mathematics', 'IP / CS'],
    highlights: [
      'Weekly tests, sample papers & full PYQ practice',
      'Comprehensive printed study notes & reference library',
      'Small focused batches with 1-on-1 doubt clearing',
      'Regular PTMs & performance tracking',
    ],
    whatsappLabel: 'Class XI & XII Commerce (CBSE / CG Board)',
    featured: true,
  },
  {
    id: 'xi-xii-humanities',
    category: 'school',
    badge: 'Board Excellence',
    title: 'Class XI & XII — Humanities',
    levelLabel: 'CBSE & CG Board',
    description:
      'Structured analytical guidance for Humanities students with answer-writing discipline, clarity over rote memorisation, and consistent exam preparation.',
    subjects: ['Economics', 'Legal Studies', 'Mathematics', 'IP / CS'],
    highlights: [
      'Conceptual clarity with structured board answer-writing',
      'Regular assessments & full-syllabus mock exams',
      'Dedicated doubt-clearing sessions before school exams',
      'Online e-learning support material',
    ],
    whatsappLabel: 'Class XI & XII Humanities (CBSE / CG Board)',
  },
  {
    id: 'xi-xii-electives',
    category: 'school',
    badge: 'Scoring Electives',
    title: 'Maths, IP/CS & Legal Studies Add-On',
    levelLabel: 'Class XI & XII • CBSE & CG Board',
    description:
      'Targeted subject mastery for optional and high-scoring electives alongside your core Commerce or Humanities stream.',
    subjects: ['Mathematics', 'IP / CS', 'Legal Studies'],
    highlights: [
      'Step-by-step numerical & problem-solving practice',
      'Previous-year question (PYQ) bank drills',
      'Flexible coordination with core board batches',
      'Personal attention in limited-size batches',
    ],
    whatsappLabel: 'Class XI & XII Elective Subjects (Maths / IP-CS / Legal Studies)',
  },
  {
    id: 'ug-commerce-management',
    category: 'college',
    badge: 'Undergraduate',
    title: 'B.Com. & BBA Coaching',
    levelLabel: 'University & College Semesters',
    description:
      'Strong semester-wise foundation in core accounting, economics, finance, and management subjects tailored for college exams and career readiness.',
    subjects: ['Financial Accounting', 'Corporate Accounting', 'Economics', 'Business Studies & Management', 'Quantitative Methods'],
    highlights: [
      'Concept-driven preparation aligned to university exams',
      'Regular practice sheets & PYQ solving',
      'Supportive doubt-resolution & reference library',
      'Career & academic guidance alongside studies',
    ],
    whatsappLabel: 'B.Com. / BBA Coaching',
    featured: true,
  },
  {
    id: 'pg-commerce-management',
    category: 'college',
    badge: 'Postgraduate',
    title: 'M.Com. & MBA Coaching',
    levelLabel: 'Postgraduate Semesters',
    description:
      'Focused academic mentoring for postgraduate learners balancing advanced commerce, analytical coursework, and professional ambitions.',
    subjects: ['Advanced Accounting', 'Managerial Economics', 'Business Strategy & Management', 'Quantitative Techniques'],
    highlights: [
      'Structured clarity on complex analytical topics',
      'Curated reference material & exam-oriented notes',
      'Approachable faculty with 10+ years experience',
      'AC classroom environment with small batch size',
    ],
    whatsappLabel: 'M.Com. / MBA Coaching',
  },
  {
    id: 'ca-foundation',
    category: 'professional',
    badge: 'ICAI Pathway',
    title: 'CA Foundation',
    levelLabel: 'Professional Entrance',
    description:
      'Rigorous conceptual grounding and exam temperament building for students aiming to clear CA Foundation with confidence right after Class XII.',
    subjects: ['Accounting', 'Business Laws', 'Quantitative Aptitude', 'Business Economics'],
    highlights: [
      'Deep conceptual foundation beyond rote learning',
      'Regular mock tests & timed practice drills',
      'PYQ & exam-pattern problem-solving sessions',
      'Stress & career counseling during prep',
    ],
    whatsappLabel: 'CA Foundation',
    featured: true,
  },
  {
    id: 'cs-foundation',
    category: 'professional',
    badge: 'ICSI Pathway',
    title: 'CS Foundation',
    levelLabel: 'Professional Entrance',
    description:
      'Guided preparation focused on legal clarity, business fundamentals, and disciplined revision schedules for Company Secretary aspirants.',
    subjects: ['Business Environment & Law', 'Business Economics', 'Accounting Fundamentals', 'Management & Ethics'],
    highlights: [
      'Clear explanation of legal & business concepts',
      'Weekly progress checks & mock tests',
      'Dedicated doubt-clearing support',
      'Structured notes & reference library access',
    ],
    whatsappLabel: 'CS Foundation',
  },
  {
    id: 'cma-foundation',
    category: 'professional',
    badge: 'ICMAI Pathway',
    title: 'CMA Foundation',
    levelLabel: 'Professional Entrance',
    description:
      'Balanced numerical and theoretical coaching designed to strengthen cost, accounting, economics, and law fundamentals for CMA aspirants.',
    subjects: ['Fundamentals of Economics & Management', 'Fundamentals of Accounting', 'Business Laws & Ethics', 'Business Maths & Statistics'],
    highlights: [
      'Focused practice on numerical accuracy & speed',
      'Mock exams & previous-year question drills',
      'Small batch size for individual attention',
      'Consistent mentoring from 10+ yrs faculty',
    ],
    whatsappLabel: 'CMA Foundation',
  },
];

export const inquiryCourseOptions = [
  'Class XI Commerce',
  'Class XII Commerce',
  'Humanities (Class XI / XII)',
  'B.Com / BBA',
  'M.Com / MBA',
  'CA / CS / CMA Foundation',
] as const;

export const inquiryBoardOptions = ['CBSE', 'CG Board', 'College / Other'] as const;

export const inquiryTimingOptions = ['Morning', 'Afternoon', 'Evening'] as const;
