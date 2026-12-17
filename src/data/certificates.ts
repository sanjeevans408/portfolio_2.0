export interface Certificate {
  id: number;
  title: string;
  organization: string;
  date: string;
  credential?: string;
  image?: string;
  preview?: string;
  featured?: boolean;
}

export const certificates: Certificate[] = [
  {
    id: 1,
    title: "Python 101 for Data Science",
    organization: "Kaggle",
    date: "2024",
    image: "/images/certificates/python-data-science.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "HackerRank Certification",
    organization: "HackerRank",
    date: "2024",
    image: "/images/certificates/hackerrank-certification.jpg",
    featured: true,
  },
  {
    id: 3,
    title: "Full Stack MERN Workshop",
    organization: "AnaptyCodeEmy / ECLearnix",
    date: "2024",
  },
  {
    id: 4,
    title: "Cloud Computing",
    organization: "AWS",
    date: "2024",
    credential: "https://drive.google.com/file/d/1tZXRn5C63DOsMf7CACzy9BxsbdRiPLDJ/view",
    preview: "https://drive.google.com/file/d/1tZXRn5C63DOsMf7CACzy9BxsbdRiPLDJ/preview",
    featured: true,
  },
  {
    id: 5,
    title: "Machine Learning",
    organization: "Coursera",
    date: "2024",
    image: "/images/certificates/machine-learning.jpg",
    featured: true,
  },
  {
    id: 6,
    title: "SQL Workshop",
    organization: "SQL Academy",
    date: "2023",
  },
  {
    id: 7,
    title: "Web Development",
    organization: "Udemy",
    date: "2023",
  },
  {
    id: 8,
    title: "N8N Automation",
    organization: "N8N Community",
    date: "2024",
  },
  {
    id: 9,
    title: "HackACE 2026",
    organization: "HackACE",
    date: "2026",
    credential: "https://drive.google.com/file/d/1BSDFqB5mZtpzt8pg1luHCuJ-kqeJikhD/view",
    preview: "https://drive.google.com/file/d/1BSDFqB5mZtpzt8pg1luHCuJ-kqeJikhD/preview",
    featured: true,
  },
  {
    id: 10,
    title: "HackNIMA 2026",
    organization: "HackNIMA",
    date: "2026",
    credential: "https://drive.google.com/file/d/1xgNELAUDE72ztvMSwU_wRr9DbptmNCSg/view",
    preview: "https://drive.google.com/file/d/1xgNELAUDE72ztvMSwU_wRr9DbptmNCSg/preview",
    featured: true,
  },
  {
    id: 11,
    title: "Workshop Completion Certificate",
    organization: "CodeEmy Technologies",
    date: "2025",
    credential: "https://drive.google.com/file/d/1OrC3G136Wt7BvEjXN2Jc9D6kMnyGus3k/view",
    preview: "https://drive.google.com/file/d/1OrC3G136Wt7BvEjXN2Jc9D6kMnyGus3k/preview",
    featured: true,
  },
];
