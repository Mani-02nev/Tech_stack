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

export type TemplateType =
    // Corporate / MNC (4)
    | 'professional' | 'corporate-clean' | 'executive-two-column' | 'classic-hr'
    // FAANG / Tech (4)
    | 'tech' | 'silicon-valley' | 'engineer-focused' | 'metrics-first'
    // Student / Fresher (4)
    | 'fresher' | 'education-first' | 'internship-focused' | 'compact-one-page'
    // Creative / Brand (4)
    | 'creative' | 'visual-hierarchy' | 'portfolio-friendly' | 'designer-layout'
    // Executive / Leadership (4)
    | 'executive' | 'minimal' | 'elegant' | 'academic';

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

export type PageType = 'PRIMARY' | 'CONTINUATION';

export type SectionType =
    | 'personal-info'
    | 'summary'
    | 'experience'
    | 'education'
    | 'projects'
    | 'skills'
    | 'certifications'
    | 'languages'
    | 'awards'
    | 'interests'
    | 'volunteer'
    | 'custom';

export interface SectionConfig {
    id: string;
    type: SectionType;
    title?: string;
    itemIds?: string[];
}

export interface PageConfig {
    pageIndex: number;
    pageType: PageType;
    sections: SectionConfig[];
}

export interface ResumeDocument {
    templateId: string;
    globalStyles: {
        fontFamily: string;
        fontSize: string;
        accentColor: string;
        lineHeight: number;
        sectionSpacing: number;
    };
    pages: PageConfig[];
}
