import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { type ResumeData, type TemplateType, type ATSResult, type JDMatchResult, type ResumeDocument, type SectionType, type PageType } from '../types';

interface ResumeState {
    resumeData: ResumeData;
    document: ResumeDocument; // New Layout Model
    template: TemplateType;
    atsResult: ATSResult | null;
    jdMatch: JDMatchResult | null;

    // Content Actions
    updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) => void;
    addExperience: (exp: Omit<ResumeData['experience'][0], 'id'>) => void;
    updateExperience: (id: string, exp: Partial<ResumeData['experience'][0]>) => void;
    removeExperience: (id: string) => void;
    addEducation: (edu: Omit<ResumeData['education'][0], 'id'>) => void;
    updateEducation: (id: string, edu: Partial<ResumeData['education'][0]>) => void;
    removeEducation: (id: string) => void;
    addProject: (project: Omit<ResumeData['projects'][0], 'id'>) => void;
    updateProject: (id: string, project: Partial<ResumeData['projects'][0]>) => void;
    removeProject: (id: string) => void;
    setSkills: (skills: string[]) => void;
    addSkill: (skill: string) => void;
    removeSkill: (skill: string) => void;
    setCertifications: (certs: string[]) => void;
    setLanguages: (langs: string[]) => void;
    setAwards: (awards: string[]) => void;
    setInterests: (interests: string[]) => void;
    setVolunteer: (volunteer: ResumeData['volunteer']) => void;

    // Meta Actions
    setTemplate: (template: TemplateType) => void;
    setRole: (role: string) => void;
    setATSResult: (result: ATSResult) => void;
    setJDMatch: (result: JDMatchResult) => void;
    resetResume: () => void;
    importResume: (data: ResumeData) => void;
    addCustomSection: (title: string) => void;
    updateCustomSection: (id: string, content: string) => void;
    removeCustomSection: (id: string) => void;

    // Layout Actions (New)
    setDocument: (doc: ResumeDocument) => void;
    addSectionToPage: (pageIndex: number, type: SectionType) => void;
    moveSection: (fromPageIndex: number, toPageIndex: number, dragIndex: number, hoverIndex: number) => void;
    removeSectionFromPage: (pageIndex: number, sectionId: string) => void;
}

const initialDocument: ResumeDocument = {
    templateId: 'professional',
    globalStyles: {
        fontFamily: 'Inter',
        fontSize: '10pt',
        accentColor: '#10B981', // Gamma Green
        lineHeight: 1.5,
        sectionSpacing: 24
    },
    pages: [
        {
            pageIndex: 0,
            pageType: 'PRIMARY',
            sections: [
                { id: '1', type: 'personal-info' },
                { id: '2', type: 'summary' },
                { id: '3', type: 'experience' },
                { id: '4', type: 'skills' }
            ]
        },
        {
            pageIndex: 1,
            pageType: 'CONTINUATION',
            sections: [
                { id: '5', type: 'projects' },
                { id: '6', type: 'education' },
                { id: '7', type: 'certifications' },
                { id: '8', type: 'languages' } // Moved here for demonstration
            ]
        }
    ]
};

const initialState: ResumeData = {
    role: 'professional',
    personalInfo: {
        fullName: 'Alexander Sterling',
        email: 'alex.sterling@premium.com',
        phone: '+1 (555) 000-1111',
        location: 'San Francisco, CA',
        website: 'https://alexsterling.design',
        summary: 'Strategic Senior Software Architect with 10+ years of experience in building planet-scale distributed systems. Expert in React, Node.js, and Cloud Infrastructure, with a proven track record of leading high-performing engineering teams at Fortune 500 companies.',
        profileImage: '',
    },
    experience: [
        {
            id: '1',
            company: 'TechFlow Global',
            position: 'Senior Software Architect',
            startDate: '2020-01',
            endDate: '',
            current: true,
            description: [
                'Led the migration of legacy monolithic architecture to high-performance microservices, improving system reliability by 99.99%.',
                'Architected a real-time data processing engine handling over 1M+ transactions per second using Node.js and Redis.',
                'Mentored a team of 15+ senior engineers, fostering a culture of technical excellence and continuous delivery.'
            ]
        }
    ],
    education: [
        {
            id: '1',
            school: 'Stanford University',
            degree: 'Master of Science',
            field: 'Computer Science',
            startDate: '2012-09',
            endDate: '2014-06',
            current: false,
            description: 'Focused on Distributed Systems and Machine Learning.'
        }
    ],
    skills: ['React', 'TypeScript', 'Node.js', 'AWS', 'Kubernetes', 'System Design', 'Team Leadership', 'GraphQL', 'Next.js'],
    projects: [
        {
            id: '1',
            name: 'OpenSource Cloud Mesh',
            description: [
                'Created a widely adopted open-source service mesh tool with over 5k GitHub stars.',
                'Optimized network latency by 45% through custom eBPF implementations.'
            ],
            link: 'https://github.com/sterling/cloud-mesh',
            technologies: ['Go', 'eBPF', 'Docker']
        }
    ],
    certifications: ['AWS Solution Architect Professional', 'Google Cloud Architect'],
    languages: ['English', 'German'],
    awards: ['Top Innovator 2023', 'Best Technical Lead'],
    interests: ['AI Research', 'Hiking', 'Photography'],
    volunteer: [],
    customSections: []
};

export const useResumeStore = create<ResumeState>()(
    persist(
        (set) => ({
            resumeData: initialState,
            document: initialDocument,
            template: 'professional',
            atsResult: null,
            jdMatch: null,

            updatePersonalInfo: (info) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        personalInfo: { ...state.resumeData.personalInfo, ...info },
                    },
                })),

            addExperience: (exp) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        experience: [
                            ...state.resumeData.experience,
                            { ...exp, id: crypto.randomUUID() },
                        ],
                    },
                })),

            updateExperience: (id, updatedExp) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        experience: state.resumeData.experience.map((exp) =>
                            exp.id === id ? { ...exp, ...updatedExp } : exp
                        ),
                    },
                })),

            removeExperience: (id) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        experience: state.resumeData.experience.filter((exp) => exp.id !== id),
                    },
                })),

            addEducation: (edu) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        education: [
                            ...state.resumeData.education,
                            { ...edu, id: crypto.randomUUID() },
                        ],
                    },
                })),

            updateEducation: (id, updatedEdu) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        education: state.resumeData.education.map((edu) =>
                            edu.id === id ? { ...edu, ...updatedEdu } : edu
                        ),
                    },
                })),

            removeEducation: (id) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        education: state.resumeData.education.filter((edu) => edu.id !== id),
                    },
                })),

            addProject: (project) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        projects: [
                            ...state.resumeData.projects,
                            { ...project, id: crypto.randomUUID() },
                        ],
                    },
                })),

            updateProject: (id, updatedProject) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        projects: state.resumeData.projects.map((proj) =>
                            proj.id === id ? { ...proj, ...updatedProject } : proj
                        ),
                    },
                })),

            removeProject: (id) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        projects: state.resumeData.projects.filter((proj) => proj.id !== id),
                    },
                })),

            setSkills: (skills) =>
                set((state) => ({
                    resumeData: { ...state.resumeData, skills },
                })),

            addSkill: (skill) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        skills: Array.from(new Set([...state.resumeData.skills, skill])),
                    },
                })),

            removeSkill: (skill) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        skills: state.resumeData.skills.filter((s) => s !== skill),
                    },
                })),

            setCertifications: (certifications) => set((state) => ({
                resumeData: { ...state.resumeData, certifications }
            })),

            setLanguages: (languages) => set((state) => ({
                resumeData: { ...state.resumeData, languages }
            })),

            setAwards: (awards) => set((state) => ({
                resumeData: { ...state.resumeData, awards }
            })),

            setInterests: (interests) => set((state) => ({
                resumeData: { ...state.resumeData, interests }
            })),

            setVolunteer: (volunteer) => set((state) => ({
                resumeData: { ...state.resumeData, volunteer }
            })),

            setTemplate: (template) => set({ template }),
            setRole: (role) => set((state) => ({
                resumeData: { ...state.resumeData, role }
            })),
            setATSResult: (atsResult) => set({ atsResult }),
            setJDMatch: (jdMatch) => set({ jdMatch }),
            resetResume: () => set({ resumeData: initialState, atsResult: null, jdMatch: null, document: initialDocument }),
            importResume: (resumeData) => set({ resumeData }),

            addCustomSection: (title) => set((state) => ({
                resumeData: {
                    ...state.resumeData,
                    customSections: [
                        ...(state.resumeData.customSections || []),
                        { id: crypto.randomUUID(), title, content: '' }
                    ]
                }
            })),

            updateCustomSection: (id, content) => set((state) => ({
                resumeData: {
                    ...state.resumeData,
                    customSections: (state.resumeData.customSections || []).map(s =>
                        s.id === id ? { ...s, content } : s
                    )
                }
            })),

            removeCustomSection: (id) => set((state) => ({
                resumeData: {
                    ...state.resumeData,
                    customSections: (state.resumeData.customSections || []).filter(s => s.id !== id)
                }
            })),

            // Layout Implementation
            setDocument: (doc) => set({ document: doc }),

            addSectionToPage: (pageIndex, type) => set((state) => {
                const newPages = [...state.document.pages];
                const targetPage = newPages.find(p => p.pageIndex === pageIndex);
                if (targetPage) {
                    targetPage.sections.push({
                        id: crypto.randomUUID(),
                        type: type
                    });
                }
                return { document: { ...state.document, pages: newPages } };
            }),

            moveSection: (fromPageIndex, toPageIndex, dragIndex, hoverIndex) => set((state) => {
                const newPages = JSON.parse(JSON.stringify(state.document.pages)); // Deep clone
                const sourcePage = newPages.find((p: any) => p.pageIndex === fromPageIndex);
                const targetPage = newPages.find((p: any) => p.pageIndex === toPageIndex);

                if (sourcePage && targetPage) {
                    const [movedSection] = sourcePage.sections.splice(dragIndex, 1);
                    targetPage.sections.splice(hoverIndex, 0, movedSection);
                }

                return { document: { ...state.document, pages: newPages } };
            }),

            removeSectionFromPage: (pageIndex, sectionId) => set((state) => {
                const newPages = [...state.document.pages];
                const page = newPages.find(p => p.pageIndex === pageIndex);
                if (page) {
                    page.sections = page.sections.filter(s => s.id !== sectionId);
                }
                return { document: { ...state.document, pages: newPages } };
            })
        }),
        {
            name: 'resume-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
