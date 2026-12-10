export interface SkillItem {
  name: string;
  iconKey:
    | 'python'
    | 'javascript'
    | 'c'
    | 'cpp'
    | 'html'
    | 'css'
    | 'react'
    | 'nodejs'
    | 'express'
    | 'mysql'
    | 'ml'
    | 'git'
    | 'github'
    | 'vscode'
    | 'streamlit';
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used for algorithms, coursework, and application development.',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'C', iconKey: 'c' },
      { name: 'C++', iconKey: 'cpp' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building clean, responsive, and accessible user interfaces.',
    skills: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'React.js', iconKey: 'react' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Designing structured server-side logic and RESTful APIs.',
    skills: [
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational schema design and structured SQL querying.',
    skills: [{ name: 'MySQL', iconKey: 'mysql' }],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    description: 'Predictive modeling, data preprocessing, and applied ML workflows.',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Machine Learning', iconKey: 'ml' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control, development environment, and rapid ML prototyping.',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Streamlit', iconKey: 'streamlit' },
    ],
  },
];
