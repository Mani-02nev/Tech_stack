import { useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import type { PageConfig, SectionType } from '../../types';
import { Trash2, GripVertical, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Import Forms
import PersonalInfoForm from '../ResumeForm/PersonalInfoForm';
import ExperienceForm from '../ResumeForm/ExperienceForm';
import SkillsForm from '../ResumeForm/SkillsForm';
import ProjectForm from '../ResumeForm/ProjectForm';
import EducationForm from '../ResumeForm/EducationForm';

const SectionItem = ({ section, pageIndex, removeSection }: any) => {
    const [isExpanded, setIsExpanded] = useState(true);
    const { resumeData, setDocument, document } = useResumeStore();

    // Helper to toggle item visibility for this section
    const toggleItem = (itemId: string) => {
        let allIds: string[] = [];

        if (section.type === 'experience') allIds = resumeData.experience.map(e => e.id);
        else if (section.type === 'projects') allIds = resumeData.projects.map(p => p.id);
        else if (section.type === 'skills') allIds = resumeData.skills;
        else if (section.type === 'education') allIds = resumeData.education.map(e => e.id);

        let activeIds = section.itemIds === undefined ? allIds : section.itemIds;

        if (activeIds.includes(itemId)) {
            // Remove it
            activeIds = activeIds.filter(id => id !== itemId);
        } else {
            // Add it
            activeIds = [...activeIds, itemId];
        }

        const newPages = [...document.pages];
        const page = newPages.find(p => p.pageIndex === pageIndex);
        if (page) {
            const sec = page.sections.find((s: any) => s.id === section.id);
            if (sec) sec.itemIds = activeIds;
        }
        setDocument({ ...document, pages: newPages });
    };

    const renderForm = () => {
        switch (section.type) {
            case 'personal-info': return <PersonalInfoForm />;
            case 'experience': return <ExperienceForm sectionConfig={section} onToggleItem={toggleItem} />;
            case 'skills': return <SkillsForm sectionConfig={section} onToggleItem={toggleItem} />;
            case 'projects': return <ProjectForm sectionConfig={section} onToggleItem={toggleItem} />;
            case 'education': return <EducationForm sectionConfig={section} onToggleItem={toggleItem} />;
            default: return <div className="p-4 text-xs text-text-muted italic">Form for {section.type} coming soon</div>;
        }
    };

    return (
        <div className="glass-card rounded-3xl mb-6 overflow-hidden shadow-dark-lg transition-all hover:border-gamma-500/50 hover:shadow-gamma-glow group">
            <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-dark-card to-dark-hover cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
                <GripVertical className="w-5 h-5 text-gamma-500/60 cursor-grab group-hover:text-gamma-500 transition-colors" />
                <span className="text-xs font-black uppercase tracking-[0.15em] text-text-primary flex-1 group-hover:text-gamma-400 transition-colors">{section.title || section.type}</span>
                <button
                    onClick={(e) => { e.stopPropagation(); removeSection(section.id); }}
                    className="p-2.5 text-text-muted hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all active:scale-90"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="p-6 border-t border-border-default bg-dark-primary/30 backdrop-blur-sm">
                            {renderForm()}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const PageEditor = ({ page }: { page: PageConfig }) => {
    const { addSectionToPage, removeSectionFromPage } = useResumeStore();

    return (
        <div className="py-8 px-6">
            <div className="mb-8 flex items-center justify-between glass-card-light p-6 rounded-3xl">
                <h2 className="text-2xl font-black text-text-primary uppercase tracking-tight">
                    Page {page.pageIndex + 1} <span className="text-gamma-500">Editor</span>
                </h2>
                <div className="text-[10px] uppercase font-bold text-gamma-400 tracking-widest border border-gamma-500/30 bg-gamma-500/10 px-4 py-2 rounded-full shadow-gamma">
                    {page.pageType}
                </div>
            </div>

            <div className="space-y-6 min-h-[500px]">
                {page.sections.map((section) => (
                    <SectionItem
                        key={section.id}
                        section={section}
                        pageIndex={page.pageIndex}
                        removeSection={(id: string) => removeSectionFromPage(page.pageIndex, id)}
                    />
                ))}
            </div>

            <div className="mt-10 pt-10 border-t border-border-default">
                <h3 className="text-xs font-black text-gamma-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add New Section
                </h3>
                <div className="flex flex-wrap gap-3">
                    {['experience', 'education', 'projects', 'skills', 'certifications', 'languages', 'awards', 'interests', 'summary', 'custom'].map(type => (
                        <button
                            key={type}
                            onClick={() => addSectionToPage(page.pageIndex, type as SectionType)}
                            className="px-5 py-3 bg-dark-card border border-border-default text-text-secondary text-[10px] font-bold uppercase tracking-[0.15em] rounded-2xl hover:bg-gamma-500 hover:text-white hover:border-gamma-500 hover:shadow-gamma transition-all active:scale-95 group"
                        >
                            <span className="group-hover:scale-110 inline-block transition-transform">+</span> {type}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PageEditor;
