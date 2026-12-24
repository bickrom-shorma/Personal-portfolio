/**
 * Update `filePath` whenever you upload or move your resume PDF (e.g. '/resume.pdf' for `public/resume.pdf`,
 * or an external HTTPS PDF URL).
 */
export const RESUME_CONFIG = {
  filePath: '/resume.pdf',
  downloadFileName: 'Bickrom_Shorma_Resume.pdf',
} as const;

export const PROFILE = {
  brand: 'BICKROM.SHORMA',
  name: 'Bickrom Shorma',
  title: 'Software Engineer',
  heroKicker: "HELLO, I'M BICKROM SHORMA",
  heroSupporting: 'Engineering Innovative Software Solutions.',
  location: 'Dhaka, Bangladesh',
  email: 'bickrombickrom21@gmail.com',
  githubUrl: 'https://github.com/bickrom-shorma',
  githubHandle: 'bickrom-shorma',
  linkedinUrl: 'https://www.linkedin.com/in/bickrom-shorma/',
  linkedinHandle: 'in/bickrom-shorma',
  portraitPath: '/assets/aistudio/image_28fc1da8.png',
  resumePath: RESUME_CONFIG.filePath,
  education: {
    institution: 'Daffodil International University',
    department: 'Software Engineering',
    degree: 'BSc in Software Engineering',
    fullDegree: 'Bachelor of Science (BSc) in Software Engineering',
    session: '2024 – 2027',
    expectedGraduation: '2027',
    cgpa: '3.66',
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
