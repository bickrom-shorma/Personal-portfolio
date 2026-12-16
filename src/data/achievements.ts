export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl: string;
  imageAlt: string;
  pdfUrl?: string;
  verifyUrl?: string;
}

export interface CodingProfileItem {
  id: 'leetcode' | 'codeforces' | 'codechef';
  platform: string;
  handle: string;
  description: string;
  profileUrl: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'aws-cloud-security-foundations',
    title: 'AWS Academy Graduate – Cloud Security Foundations',
    issuer: 'AWS Academy',
    date: 'November 30, 2026',
    imageUrl: '/assets/aistudio/aws_cloud_security_foundations.png',
    imageAlt:
      'AWS Academy Graduate Cloud Security Foundations Training Badge certificate for Bickrom Shorma',
    pdfUrl:
      '/assets/aistudio/AWS_Academy_Graduate___Cloud_Security_Foundations___Training_Badge_Badge20261206-20-f17lya_963d2217.pdf',
    verifyUrl: 'https://www.credly.com/go/DgPWF2j5',
  },
  {
    id: 'codesignal-design-patterns-java',
    title: 'Mastering Design Patterns with Java',
    issuer: 'CodeSignal',
    date: 'April 11, 2026',
    imageUrl: '/assets/aistudio/Final_certificate_design_pattern_64598051.png',
    imageAlt:
      'CodeSignal Certificate of Achievement for Mastering Design Patterns with Java for Bickrom Shorma',
    verifyUrl:
      'https://codesignal.com/learn/certificates/cmmp6l8rb005ul80430hf4m9r/course-paths/85',
  },
  {
    id: 'google-cloud-generative-ai',
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud · Simplilearn SkillUP',
    date: 'July 11, 2026',
    imageUrl: '/assets/aistudio/Generative_AI-1_1fbf0a44.png',
    imageAlt:
      'Simplilearn SkillUP Powered by Google Cloud certificate for Introduction to Generative AI for Bickrom Shorma',
  },
  {
    id: 'freecodecamp-responsive-web-design',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: 'November 28, 2025',
    imageUrl: '/assets/aistudio/freecodecamp_certificate_Web_resposive_design_0d16dd6e.png',
    imageAlt:
      'freeCodeCamp Responsive Web Design Developer Certification for Bickrom Shorma',
    verifyUrl: 'https://freecodecamp.org/certification/bickrom/responsive-web-design-v9',
  },
];

export const CODING_PROFILES: CodingProfileItem[] = [
  {
    id: 'leetcode',
    platform: 'LeetCode',
    handle: 'bickrom55',
    description:
      'Practice coding problems and improve algorithmic problem-solving skills.',
    profileUrl: 'https://leetcode.com/u/bickrom55/',
  },
  {
    id: 'codeforces',
    platform: 'Codeforces',
    handle: 'ZeroTrace_7',
    description:
      'Participate in competitive programming contests and strengthen problem-solving abilities.',
    profileUrl: 'https://codeforces.com/profile/ZeroTrace_7',
  },
  {
    id: 'codechef',
    platform: 'CodeChef',
    handle: 'kalvairabh',
    description:
      'Explore competitive programming challenges and develop programming skills.',
    profileUrl: 'https://www.codechef.com/users/kalvairabh',
  },
];
