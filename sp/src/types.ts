export interface Experience {
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string[];
}

export interface Education {
    id: string;
    school: string;
    degree: string;
    field: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
}

export interface Project {
    id: string;
    name: string;
    description: string[];
    link: string;
    technologies: string[];
}

export interface PersonalInfo {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    summary: string;
    profileImage?: string;
}

export interface CustomSection {
    id: string;
    title: string;
    content: string;
}

export interface ResumeData {
    role: string;
    personalInfo: PersonalInfo;
    experience: Experience[];
    education: Education[];
    skills: string[];
    projects: Project[];
    certifications: string[];
    languages: string[];
    awards: string[];
    interests: string[];
    volunteer: Experience[];
    customSections: CustomSection[];
}

export type TemplateType = 'professional' | 'tech' | 'fresher' | 'modern' | 'creative' | 'minimal' | 'executive' | 'elegant' | 'academic';

export interface ATSResult {
    score: number;
    feedback: string;
    improvementAreas: string[];
    missingKeywords: string[];
}

export interface JDMatchResult {
    score: number;
    matchingSkills: string[];
    missingSkills: string[];
    recommendations: string;
}
