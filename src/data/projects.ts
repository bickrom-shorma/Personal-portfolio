import govServiceImage from '../assets/images/project_govservice_bd_1796920716222.jpg';
import cancerPredictionImage from '../assets/images/project_cancer_prediction_1796920717452.jpg';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl: string;
  imageAlt: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'govservice-bd',
    title: 'GovService-BD',
    category: 'Full-Stack Web Platform',
    description:
      'A Bangladesh Government Paperwork and Service Guide Platform designed to help users understand government services, application procedures, required documents, and related information.',
    technologies: ['React', 'Vite', 'Node.js', 'Express.js', 'MySQL', 'JWT'],
    githubUrl: 'https://github.com/bickrom-shorma/GovService-BD',
    imageUrl: govServiceImage,
    imageAlt: 'GovService-BD web platform interface illustration',
  },
  {
    id: 'cancer-prediction-ml',
    title: 'Cancer-Prediction-ML',
    category: 'Machine Learning Application',
    description:
      'A Machine Learning-based cancer prediction project developed using Python and Streamlit.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit'],
    githubUrl: 'https://github.com/bickrom-shorma/Cancer-Prediction-ML',
    imageUrl: cancerPredictionImage,
    imageAlt: 'Cancer-Prediction-ML classification and diagnostic data visualization',
  },
];
