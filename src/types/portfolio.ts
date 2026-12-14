export type ScreenId =
  | 'overview'
  | 'about'
  | 'projects'
  | 'project-details'
  | 'tech-stack'
  | 'achievements'
  | 'education'
  | 'wrapped'
  | 'terminal'
  | 'assistant'
  | 'contact';

export type ProjectStatus = 'Deployed' | 'Completed' | 'In Progress' | 'Planned';

export type ProjectCategory =
  | 'All Projects'
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Full-stack Development'
  | 'Web Development'
  | 'Data Analytics'
  | 'Hackathon Projects';

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  thumbnail: string;
  thumbnailAlt: string;
  screenshots: { src: string; caption: string }[];
  status: ProjectStatus;
  primaryCategory: Exclude<ProjectCategory, 'All Projects'>;
  categories: Exclude<ProjectCategory, 'All Projects'>[];
  technologies: string[];
  featured: boolean;
  sortOrder: number;
  problemStatement: string;
  proposedSolution: string;
  keyFeatures: string[];
  architectureOverview: {
    summary: string;
    layers: { layer: string; detail: string }[];
  };
  developmentProcess: string[];
  individualContribution: string;
  challengesAndSolutions: { challenge: string; solution: string }[];
  resultsAndImpact: string[];
  githubUrl: string;
  liveUrl: string;
}

export type TechCategory =
  | 'Programming Languages'
  | 'Frontend Development'
  | 'Backend Development'
  | 'Databases'
  | 'AI and Machine Learning'
  | 'Data Analytics'
  | 'Developer Tools';

export interface TechItem {
  id: string;
  name: string;
  category: TechCategory;
  iconKey: string;
  description: string;
  projectIds: string[];
  verified?: boolean;
}

export interface AchievementItem {
  id: string;
  eventName: string;
  position: string;
  date: string;
  institution: string;
  projectId?: string;
  projectName: string;
  description: string;
  contribution: string;
  focusArea: string;
  supportingImage?: string;
  credentialUrl?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  certificateImage: string;
  notes?: string;
}

export interface EducationTimelineMilestone {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface PortfolioConfig {
  workspaceName: string;
  personal: {
    name: string;
    firstName: string;
    initials: string;
    designation: string;
    greeting: string;
    headline: string;
    intro: string;
    location: string;
    availability: string;
    profileImage: string;
    profileAlt: string;
    email: string;
    emailPlaceholder: string;
    githubUrl: string;
    githubHandlePlaceholder: string;
    linkedinUrl: string;
    linkedinHandlePlaceholder: string;
    cgpa: string;
    cgpaNote: string;
    philosophy: string;
    biography: string[];
    technicalInterests: string[];
    careerInterests: string[];
    currentlyBuilding: {
      focus: string;
      activeProjectId: string;
      exploring: string[];
    };
  };
  education: {
    institution: string;
    institutionNote: string;
    degree: string;
    branch: string;
    status: string;
    timeline: string;
    cgpa: string;
    highlights: string[];
  };
  resume: {
    available: boolean;
    filePath: string;
    downloadFilename: string;
    lastUpdatedNote: string;
  };
  contact: {
    invitation: string;
    formEndpoint: string;
  };
}
