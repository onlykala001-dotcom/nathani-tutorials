export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
  caption: string;
  span?: 'wide' | 'normal';
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'classroom-session',
    src: '/images/classroom.jpg',
    title: 'Focused AC Classroom Session',
    category: 'Classroom',
    caption: 'Students writing assessments inside our air-conditioned, distraction-free classroom in Bilaspur.',
    span: 'wide',
  },
  {
    id: 'felicitation-vanshika',
    src: '/images/felicitation-vanshika.jpg',
    title: 'Topper Felicitation Moment',
    category: 'Felicitation',
    caption: 'Faculty honouring Class XI KPS topper Vanshika Kalwani (Acc 95, Eco 90, BSt 97), who went on to score 100/100 in Class XII Business Studies.',
    span: 'normal',
  },
  {
    id: 'brand-wall-logo',
    src: '/images/logo-3d.jpg',
    title: 'Nathani Tutorials Identity',
    category: 'Campus',
    caption: 'Excellence in Commerce Education — 10+ years of trusted mentoring in Bilaspur, Chhattisgarh.',
    span: 'normal',
  },
  {
    id: 'poster-2024-25-gallery',
    src: '/images/poster-2024-25.jpg',
    title: '12th CBSE 2024–25 Achievers',
    category: 'Results',
    caption: '15 students celebrated across KPS, DAV, LCIT, St. Xaviers, and BPS, headlined by 100/100 in Business Studies.',
    span: 'normal',
  },
  {
    id: 'courses-overview-banner',
    src: '/images/courses-poster.jpg',
    title: 'Academic Programs Overview',
    category: 'Programs',
    caption: 'School boards (CBSE & CG Board), UG/PG college degrees, and CA/CS/CMA Foundation under one roof.',
    span: 'wide',
  },
];
