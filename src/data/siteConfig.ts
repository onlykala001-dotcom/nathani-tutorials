export const siteConfig = {
  brandName: 'Nathani Tutorials',
  tagline: 'Excellence in Commerce Education',
  sessionBanner: 'Admissions Open — Session 2027–28',
  announcementText:
    'Admissions Open — Session 2027–28 | Early Admission Enquiries Open | Call 076939 38898',
  address: {
    line1: '1st Floor, SB Avenues, Ganesh Chowk',
    line2: 'Near Luthra Hospital, Bilaspur, Chhattisgarh 495001',
    full: '1st Floor, SB Avenues, Ganesh Chowk, Near Luthra Hospital, Bilaspur, Chhattisgarh 495001',
    short: 'SB Avenues, Ganesh Chowk, Bilaspur',
  },
  phone: {
    display: '076939 38898',
    international: '+91 76939 38898',
    telHref: 'tel:+917693938898',
    whatsappNumber: '917693938898',
  },
  email: 'nathanitutorials99@gmail.com',
  emailHref: 'mailto:nathanitutorials99@gmail.com',
  social: {
    instagram: 'https://www.instagram.com/nathanitutorials/',
    facebook: 'https://www.facebook.com/nathanitutorials/',
  },
  timings: {
    weekdays: 'Monday – Saturday: 10:00 AM – 8:00 PM',
    sunday: 'Sunday: Closed',
    short: 'Mon–Sat, 10:00 AM – 8:00 PM',
    openHourIST: 10,
    closeHourIST: 20,
  },
  ratings: {
    score: '5.0',
    justdialCount: 147,
    magicpinCount: 30,
    totalReviews: 177,
  },
  maps: {
    embedUrl:
      'https://maps.google.com/maps?q=SB+Avenues,+Ganesh+Chowk,+near+Luthra+Hospital,+Bilaspur,+Chhattisgarh+495001&t=&z=16&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=SB+Avenues,+Ganesh+Chowk,+near+Luthra+Hospital,+Bilaspur,+Chhattisgarh+495001',
  },
  formspreeEndpoint: (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim() ?? '',
  navLinks: [
    { label: 'Courses', href: '#courses' },
    { label: 'Results', href: '#results' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#contact' },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.phone.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
