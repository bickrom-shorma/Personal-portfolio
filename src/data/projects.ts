export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'govservice-bd',
    title: 'GovService-BD',
    category: 'Full-Stack Web Application',
    description:
      'A Bangladesh Government Paperwork & Service Guide Platform that helps citizens access government service information, understand documentation requirements, and follow application procedures.',
    technologies: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MySQL', 'JWT'],
    githubUrl: 'https://github.com/bickrom-shorma/GovService-BD',
  },
  {
    id: 'cancer-prediction-ml',
    title: 'Cancer-Prediction-ML',
    category: 'Machine Learning Application',
    description:
      'A machine learning application that predicts whether a cancer case is Benign or Malignant using a trained classification model and an interactive Streamlit interface.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit'],
    githubUrl: 'https://github.com/bickrom-shorma/Cancer-Prediction-ML',
  },
  {
    id: 'mindtrack-mental-health-prediction',
    title: 'MindTrack – Mental Health Prediction',
    category: 'AI / Machine Learning Project',
    description:
      "A Machine Learning-based web application that predicts an individual's mental health score using social media usage patterns, lifestyle habits, and personal information.",
    technologies: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'FastAPI',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    githubUrl: 'https://github.com/bickrom-shorma/mindtrack-mental-health-prediction',
  },
];
