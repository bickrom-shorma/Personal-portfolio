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
    id: 'programming',
    title: 'Programming',
    description: 'Core languages for algorithmic problem-solving, systems logic, and scripting.',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'C', iconKey: 'c' },
      { name: 'C++', iconKey: 'cpp' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Crafting clean, accessible, and responsive web user interfaces.',
    skills: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'React.js', iconKey: 'react' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Building structured server APIs, authentication flows, and business logic.',
    skills: [
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational data modeling, normalization, and SQL query optimization.',
    skills: [{ name: 'MySQL', iconKey: 'mysql' }],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    description: 'Data preprocessing, predictive modeling, and applied machine learning.',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Machine Learning', iconKey: 'ml' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Version control workflows, code editing, and rapid ML prototyping.',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Streamlit', iconKey: 'streamlit' },
    ],
  },
];
