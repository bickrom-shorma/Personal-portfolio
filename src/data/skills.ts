export type SkillIconKey =
  | 'c'
  | 'cpp'
  | 'python'
  | 'java'
  | 'html'
  | 'css'
  | 'javascript'
  | 'react'
  | 'bootstrap'
  | 'fastapi'
  | 'flask'
  | 'nodejs'
  | 'express'
  | 'rest-api'
  | 'mysql'
  | 'mongodb'
  | 'ml'
  | 'dl'
  | 'scikit-learn'
  | 'pytorch'
  | 'pandas'
  | 'numpy'
  | 'matplotlib'
  | 'seaborn'
  | 'git'
  | 'github'
  | 'vscode'
  | 'jupyter'
  | 'colab'
  | 'postman'
  | 'mysql-workbench'
  | 'streamlit'
  | 'render';

export interface SkillItem {
  name: string;
  iconKey: SkillIconKey;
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
    title: 'Programming Languages',
    description:
      'Core languages for algorithmic problem-solving, object-oriented design, and software development.',
    skills: [
      { name: 'C', iconKey: 'c' },
      { name: 'C++', iconKey: 'cpp' },
      { name: 'Python', iconKey: 'python' },
      { name: 'Java', iconKey: 'java' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description:
      'Building responsive, accessible, and interactive web user interfaces.',
    skills: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'React.js', iconKey: 'react' },
      { name: 'Bootstrap', iconKey: 'bootstrap' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description:
      'Designing server-side architectures, API endpoints, and application logic.',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'FastAPI', iconKey: 'fastapi' },
      { name: 'Flask', iconKey: 'flask' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'REST API', iconKey: 'rest-api' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description:
      'Structured relational schemas and flexible document-oriented data storage.',
    skills: [
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'MongoDB', iconKey: 'mongodb' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    description:
      'Data analysis, statistical visualization, predictive modeling, and neural networks.',
    skills: [
      { name: 'Machine Learning', iconKey: 'ml' },
      { name: 'Deep Learning', iconKey: 'dl' },
      { name: 'Scikit-learn', iconKey: 'scikit-learn' },
      { name: 'PyTorch', iconKey: 'pytorch' },
      { name: 'Pandas', iconKey: 'pandas' },
      { name: 'NumPy', iconKey: 'numpy' },
      { name: 'Matplotlib', iconKey: 'matplotlib' },
      { name: 'Seaborn', iconKey: 'seaborn' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    description:
      'Version control, API testing, notebooks, database administration, and cloud deployment.',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Jupyter Notebook', iconKey: 'jupyter' },
      { name: 'Google Colab', iconKey: 'colab' },
      { name: 'Postman', iconKey: 'postman' },
      { name: 'MySQL Workbench', iconKey: 'mysql-workbench' },
      { name: 'Streamlit', iconKey: 'streamlit' },
      { name: 'Render', iconKey: 'render' },
    ],
  },
];
