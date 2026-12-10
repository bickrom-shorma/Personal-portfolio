export const PROFILE = {
  brand: 'BICKROM.SHORMA',
  name: 'Bickrom Shorma',
  title: 'Software Engineer',
  headline: 'Building Practical Software & Exploring Intelligent Systems',
  shortIntro:
    'Software Engineering undergraduate at Daffodil International University focused on full-stack web development, problem-solving, and Machine Learning.',
  location: 'Dhaka, Bangladesh',
  email: 'bickrombickrom21@gmail.com',
  githubUrl: 'https://github.com/bickrom-shorma',
  githubHandle: 'bickrom-shorma',
  linkedinUrl: 'https://www.linkedin.com/in/bickrom-shorma/',
  linkedinHandle: 'in/bickrom-shorma',
  portraitPath: '/images/profile-placeholder.png',
  resumePath: '/resume.pdf',
  education: {
    institution: 'Daffodil International University',
    department: 'Software Engineering',
    degree: 'Bachelor of Science (BSc) in Software Engineering',
    session: '2024–2027',
    expectedGraduation: '2027',
    cgpa: '3.70',
    cgpaScale: '4.00',
  },
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'github', label: 'GitHub' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
] as const;
