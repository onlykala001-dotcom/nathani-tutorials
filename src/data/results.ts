export type ResultYearKey = '2025-26' | '2024-25' | '2023-24' | '2023';

export interface SubjectScore {
  label: string;
  score: number;
  perfect?: boolean;
}

export interface StudentResult {
  name: string;
  percentage?: string;
  school: string;
  rankBadge?: string;
  specialBadge?: string;
  scores?: SubjectScore[];
  avatar?: string;
  featured?: boolean;
}

export interface ResultCohort {
  key: ResultYearKey;
  tabLabel: string;
  title: string;
  subtitle: string;
  students: StudentResult[];
}

export interface ResultPoster {
  id: string;
  year: ResultYearKey;
  title: string;
  caption: string;
  src: string;
}

export interface MentorshipJourney {
  name: string;
  school: string;
  xiLabel: string;
  xiiLabel: string;
  highlight: string;
  avatar?: string;
}

export const bilaspurSchools = [
  'DPS',
  'KPS',
  'DAV',
  'St. Vincent Pallotti',
  'Brilliant Public School',
  'LCIT',
  'St. Francis',
  'MMAPS',
  "Xavier's",
  'Maharishi Vidya Mandir',
] as const;

export const mentorshipSpotlight: MentorshipJourney[] = [
  {
    name: 'Vanshika Kalwani',
    school: 'KPS',
    xiLabel: 'Class XI Topper • Acc 95 | Eco 90 | BSt 97',
    xiiLabel: 'Class XII: 93% • 1st Rank in KPS',
    highlight: '100/100 in Business Studies',
    avatar: '/images/topper-vanshika.jpg',
  },
  {
    name: 'Somil Kalwani',
    school: 'KPS',
    xiLabel: 'Class XI Topper • Acc 99 | Eco 89 | BSt 91',
    xiiLabel: 'Class XII: 90.6% • Acc 98 | Eco 90 | BSt 91',
    highlight: 'Consistent 90%+ & 98–99 in Acc',
    avatar: '/images/topper-somil.jpg',
  },
  {
    name: 'Kavya Manwani',
    school: 'LCIT',
    xiLabel: 'Class XI Topper • Acc 97 | Eco 90 | BSt 94',
    xiiLabel: 'Class XII: 92.2% • 3rd Rank in LCIT',
    highlight: 'Acc 98 | Eco 97 in Boards',
    avatar: '/images/topper-kavya.jpg',
  },
];

export const resultCohorts: ResultCohort[] = [
  {
    key: '2024-25',
    tabLabel: '2024–25',
    title: '12th CBSE Results (2024–25)',
    subtitle: 'Featuring a perfect 100/100 in Business Studies and five 90%+ scholars.',
    students: [
      {
        name: 'Vanshika Kalwani',
        percentage: '93%',
        school: 'KPS',
        rankBadge: 'First Rank in KPS',
        specialBadge: '100/100 Business Studies',
        avatar: '/images/topper-vanshika.jpg',
        featured: true,
        scores: [
          { label: 'Acc', score: 94 },
          { label: 'Eco', score: 89 },
          { label: 'BSt', score: 100, perfect: true },
        ],
      },
      {
        name: 'Rajeev Wadhwani',
        percentage: '93%',
        school: 'DAV',
        rankBadge: 'Second Rank in DAV',
        avatar: '/images/topper-rajeev.jpg',
        featured: true,
        scores: [
          { label: 'Acc', score: 97 },
          { label: 'Eco', score: 95 },
          { label: 'BSt', score: 91 },
        ],
      },
      {
        name: 'Kavya Manwani',
        percentage: '92.2%',
        school: 'LCIT',
        rankBadge: 'Third Rank in LCIT',
        avatar: '/images/topper-kavya.jpg',
        featured: true,
        scores: [
          { label: 'Acc', score: 98 },
          { label: 'Eco', score: 97 },
          { label: 'BSt', score: 91 },
        ],
      },
      {
        name: 'Somil Kalwani',
        percentage: '90.6%',
        school: 'KPS',
        avatar: '/images/topper-somil.jpg',
        scores: [
          { label: 'Acc', score: 98 },
          { label: 'Eco', score: 90 },
          { label: 'BSt', score: 91 },
        ],
      },
      {
        name: 'Raksha Singh',
        percentage: '90.6%',
        school: 'KPS',
        avatar: '/images/topper-raksha.jpg',
        scores: [{ label: 'Eco', score: 92 }],
      },
      {
        name: 'Komal Aghija',
        percentage: '88%',
        school: 'LCIT',
        avatar: '/images/topper-komal.jpg',
        scores: [
          { label: 'Acc', score: 92 },
          { label: 'Eco', score: 88 },
          { label: 'BSt', score: 81 },
        ],
      },
      {
        name: 'Suruchi Adwani',
        percentage: '87%',
        school: 'LCIT',
        avatar: '/images/topper-suruchi.jpg',
        scores: [
          { label: 'Acc', score: 97 },
          { label: 'Eco', score: 90 },
          { label: 'BSt', score: 81 },
        ],
      },
      {
        name: 'Bhumi Rawlani',
        percentage: '84.2%',
        school: 'LCIT',
        avatar: '/images/topper-bhumi.jpg',
        scores: [
          { label: 'Acc', score: 86 },
          { label: 'Eco', score: 88 },
        ],
      },
      {
        name: 'Prem Mulchandani',
        percentage: '82%',
        school: 'LCIT',
        avatar: '/images/topper-prem.jpg',
        scores: [
          { label: 'Acc', score: 84 },
          { label: 'Eco', score: 96 },
        ],
      },
      {
        name: 'Aditi Singh',
        percentage: '80%',
        school: 'LCIT',
        avatar: '/images/topper-aditi.jpg',
      },
      {
        name: 'Manashvi Tamrakar',
        percentage: '79%',
        school: 'LCIT',
        avatar: '/images/topper-manashvi.jpg',
        scores: [{ label: 'Eco', score: 90 }],
      },
      {
        name: 'Sneha Rohra',
        percentage: '75.2%',
        school: 'LCIT',
        avatar: '/images/topper-sneha.jpg',
      },
      {
        name: 'Rajeev Pandey',
        percentage: '71.6%',
        school: 'St. Xaviers',
        avatar: '/images/topper-rajeev-p.jpg',
      },
      {
        name: 'Ekasdeep Singh',
        percentage: '71.6%',
        school: 'BPS',
        avatar: '/images/topper-ekasdeep.jpg',
        scores: [{ label: 'Eco', score: 85 }],
      },
      {
        name: 'Meet Sirwani',
        percentage: '70%',
        school: 'BPS',
        avatar: '/images/topper-meet.jpg',
        scores: [{ label: 'Eco', score: 86 }],
      },
    ],
  },
  {
    key: '2025-26',
    tabLabel: '2025–26',
    title: '12th CBSE Board Results (2025–26)',
    subtitle: '100% pass rate with Rank 1 school toppers across DPS and St. Vincent Pallotti.',
    students: [
      {
        name: 'Suyashi Agrawal',
        percentage: '93.8%',
        school: 'DPS',
        rankBadge: 'Rank 1 in DPS',
        featured: true,
        scores: [
          { label: 'Eco', score: 93 },
          { label: 'BSt', score: 97 },
        ],
      },
      {
        name: 'Govind Choudhary',
        percentage: '90.4%',
        school: 'St. Vincent Pallotti',
        rankBadge: 'Rank 1 in Pallotti',
        featured: true,
        scores: [
          { label: 'Acc', score: 90 },
          { label: 'Eco', score: 91 },
          { label: 'BSt', score: 95 },
        ],
      },
      {
        name: 'Daksh Gidwani',
        percentage: '89%',
        school: 'Brilliant Public School',
        featured: true,
        scores: [
          { label: 'Acc', score: 92 },
          { label: 'Eco', score: 95 },
        ],
      },
      {
        name: 'Khushi Sabwani',
        percentage: '89%',
        school: 'Brilliant Public School',
        scores: [{ label: 'Eco', score: 93 }],
      },
      {
        name: 'Samrath Chhabra',
        percentage: '87.2%',
        school: 'DPS',
      },
      {
        name: 'Aavishi Agrey',
        percentage: '87%',
        school: 'MMAPS',
        scores: [{ label: 'BSt', score: 91 }],
      },
      {
        name: 'Milky Dewangan',
        percentage: '86.2%',
        school: "Xavier's",
        scores: [{ label: 'BSt', score: 90 }],
      },
      {
        name: 'Shraddha Trivedi',
        percentage: '86%',
        school: 'St. Vincent Pallotti',
        scores: [{ label: 'BSt', score: 93 }],
      },
      {
        name: 'Kritika Jangde',
        percentage: '85.8%',
        school: 'St. Vincent Pallotti',
        scores: [
          { label: 'Eco', score: 91 },
          { label: 'BSt', score: 95 },
        ],
      },
      {
        name: 'Prisha Shukla',
        percentage: '85.2%',
        school: 'Brilliant Public School',
      },
      {
        name: 'Khushboo Raikesh',
        percentage: '84.6%',
        school: 'DAV',
      },
      {
        name: 'Amithi Soni',
        percentage: '82.6%',
        school: 'Brilliant Public School',
      },
      {
        name: 'Nishika Bajaj',
        percentage: '81.2%',
        school: 'St. Francis',
      },
      {
        name: 'Neha Jaiswani',
        percentage: '81%',
        school: 'Maharishi Vidya Mandir',
      },
      {
        name: 'Lavanya Sharma',
        percentage: '80%',
        school: 'DAV',
      },
    ],
  },
  {
    key: '2023-24',
    tabLabel: '2023–24 (Class XI)',
    title: 'Class XI School Toppers (2023–24)',
    subtitle: 'Building board-winning momentum one full year ahead of Class XII exams.',
    students: [
      {
        name: 'Somil Kalwani',
        school: 'KPS',
        rankBadge: 'Topper: KPS',
        specialBadge: '99/100 in Accountancy',
        avatar: '/images/topper-somil.jpg',
        featured: true,
        scores: [
          { label: 'Acc', score: 99 },
          { label: 'Eco', score: 89 },
          { label: 'BSt', score: 91 },
        ],
      },
      {
        name: 'Vanshika Kalwani',
        school: 'KPS',
        rankBadge: 'Topper: KPS',
        avatar: '/images/topper-vanshika.jpg',
        featured: true,
        scores: [
          { label: 'Acc', score: 95 },
          { label: 'Eco', score: 90 },
          { label: 'BSt', score: 97 },
        ],
      },
      {
        name: 'Kavya Manwani',
        school: 'LCIT',
        rankBadge: 'Topper: LCIT',
        avatar: '/images/topper-kavya.jpg',
        featured: true,
        scores: [
          { label: 'Acc', score: 97 },
          { label: 'Eco', score: 90 },
          { label: 'BSt', score: 94 },
        ],
      },
    ],
  },
  {
    key: '2023',
    tabLabel: '2023',
    title: '12th CBSE Board Result (2023)',
    subtitle: 'Consistent board track record across Bilaspur schools.',
    students: [
      {
        name: 'Rohit Wadhwani',
        percentage: '86%',
        school: 'DAV',
        avatar: '/images/topper-rohit.jpg',
        featured: true,
      },
    ],
  },
];

export const originalPosters: ResultPoster[] = [
  {
    id: 'poster-2024-25',
    year: '2024-25',
    title: '12th CBSE Results 2024–25',
    caption: 'Featuring Vanshika Kalwani (100/100 BSt, 1st Rank KPS), Rajeev Wadhwani (2nd Rank DAV), Kavya Manwani (3rd Rank LCIT), and 12 more achievers.',
    src: '/images/poster-2024-25.jpg',
  },
  {
    id: 'poster-2023-24',
    year: '2023-24',
    title: 'Class XI Topper Felicitation 2023–24',
    caption: 'Vanshika Kalwani — KPS Topper (Acc: 95, Eco: 90, BSt: 97) honoured at Nathani Tutorials.',
    src: '/images/poster-2023-24.jpg',
  },
  {
    id: 'poster-2023',
    year: '2023',
    title: '12th CBSE Board Result 2023',
    caption: 'Rohit Wadhwani — 86% (DAV Public School, Bilaspur).',
    src: '/images/poster-2023.jpg',
  },
];
