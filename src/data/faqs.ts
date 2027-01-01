export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'study-material',
    question: 'Do students receive printed study material and access to reference books?',
    answer:
      'Yes. Enrolled students receive comprehensive, chapter-wise study material prepared for conceptual clarity, along with sample papers, previous-year question (PYQ) banks, well-stocked reference library access, and online e-learning resources.',
  },
  {
    id: 'batch-size',
    question: 'How big are the batches, and will my child get individual attention?',
    answer:
      'We intentionally maintain small batch sizes to avoid overcrowding. This enables faculty to track every student’s progress closely, answer questions during class, and provide personalised feedback ahead of school and board examinations.',
  },
  {
    id: 'timings',
    question: 'What are the institute timings and batch options?',
    answer:
      'The institute is open Monday to Saturday from 10:00 AM to 8:00 PM (closed on Sundays). Morning, afternoon, and evening batch options are arranged around school and college schedules—reach out on 076939 38898 to check current slot availability for your class.',
  },
  {
    id: 'doubt-clearing',
    question: 'How are doubts resolved outside regular lecture hours?',
    answer:
      'We run dedicated doubt-clearing sessions so no student falls behind on tricky journal entries, numericals, or economic theory. Faculty stay approachable and encourage one-on-one questions before exams and during weekly test reviews.',
  },
  {
    id: 'testing-ptm',
    question: 'How frequently are tests conducted and how are parents updated?',
    answer:
      'Students take weekly tests, regular mock exams, and full-syllabus practice papers modeled on board and university formats. Performance assessments are shared with parents through regular Parent-Teacher Meetings (PTMs), backed by a strict attendance and code-of-conduct policy.',
  },
  {
    id: 'demo-admission',
    question: 'How do I book a free demo class or enquire for Session 2027–28?',
    answer:
      'You can submit the quick inquiry form on this page, message us directly on WhatsApp, or call 076939 38898. We will coordinate a free demo class at our Ganesh Chowk centre so students and parents can experience our teaching style before enrolling.',
  },
  {
    id: 'boards-courses',
    question: 'Which boards, streams, and college courses are taught at Nathani Tutorials?',
    answer:
      'We coach Class XI & XII students from both CBSE and CG Board across Commerce (primary) and Humanities streams—covering Accountancy, Economics, Business Studies, Mathematics, IP/CS, and Legal Studies. We also offer coaching for B.Com., BBA, M.Com., MBA, and CA / CS / CMA Foundation.',
  },
];
