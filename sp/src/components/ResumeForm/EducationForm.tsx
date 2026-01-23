import { useResumeStore } from '../../store/resumeStore';
import { GraduationCap, Plus, Trash2, Sparkles, School, BookOpen, Calendar, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { aiService } from '../../services/aiService';
import { useState } from 'react';

const EducationForm = ({ sectionConfig, onToggleItem }: { sectionConfig?: any, onToggleItem?: (id: string) => void }) => {
    const { resumeData, addEducation, updateEducation, removeEducation } = useResumeStore();
    const [isOptimizing, setIsOptimizing] = useState<string | null>(null);

    const handleOptimize = async (eduId: string, text: string) => {
        if (!text) return;
        setIsOptimizing(eduId);
        try {
            const polished = await aiService.rewriteProfessional(text, 'Student/Academic Achievement', resumeData.role);
            updateEducation(eduId, { description: polished });
        } finally {
            setIsOptimizing(null);
        }
    };

    // Helper to check visibility
    const isVisible = (id: string) => {
        if (!sectionConfig || !sectionConfig.itemIds) return true; // Default show all
        return sectionConfig.itemIds.includes(id);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {!sectionConfig && (
                <div className="flex items-center justify-between glass-card p-6 rounded-3xl border-gamma-500/20">
                    <div>
                        <h3 className="text-xl font-black text-text-primary flex items-center gap-3 tracking-tight uppercase">
                            <GraduationCap className="w-6 h-6 text-gamma-500" />
                            Academic Background
                        </h3>
                        <p className="text-sm text-text-muted font-medium mt-1">Highlight your educational achievements and expertise.</p>
                    </div>
                    <button
                        onClick={() => addEducation({ school: '', degree: '', field: '', startDate: '', endDate: '', description: '', current: false })}
                        className="flex items-center gap-2.5 px-6 py-3 bg-gamma-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-gamma-600 transition-all shadow-gamma active:scale-95 group"
                    >
                        <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                        Add Education
                    </button>
                </div>
            )}

            <div className="space-y-10">
                <AnimatePresence>
                    {(resumeData.education || []).map((edu, idx) => {
                        const visible = isVisible(edu.id);
                        return (
                            <motion.div
                                key={edu.id}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: visible ? 1 : 0.4, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: idx * 0.1 }}
                                className={`relative p-8 glass-card rounded-3xl shadow-dark-lg group transition-all ${visible ? 'border-gamma-500/20' : 'border-dashed border-gamma-500/10 bg-dark-hover/50'}`}
                            >
                                {/* Page Visibility Toggle */}
                                {sectionConfig && onToggleItem && (
                                    <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={visible}
                                            onChange={() => onToggleItem(edu.id)}
                                            className="w-5 h-5 rounded border-gamma-500/30 bg-dark-hover text-gamma-500 focus:ring-gamma-500 cursor-pointer"
                                        />
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
                                            {visible ? 'Show on Page' : 'Hidden'}
                                        </span>
                                    </div>
                                )}

                                <button
                                    onClick={() => removeEducation(edu.id)}
                                    className="absolute -top-3 -right-3 p-3 bg-dark-card text-red-400 rounded-2xl shadow-dark-lg border border-red-500/30 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all z-10 active:scale-90"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                                    <div className="space-y-2.5 md:col-span-2">
                                        <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Institution / University</label>
                                        <div className="relative group/input">
                                            <School className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within/input:text-gamma-500 transition-colors" />
                                            <input
                                                type="text"
                                                value={edu.school}
                                                onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
                                                className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted"
                                                placeholder="e.g. Oxford University"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Degree / Qualification</label>
                                        <div className="relative group/input">
                                            <Award className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within/input:text-gamma-500 transition-colors" />
                                            <input
                                                type="text"
                                                value={edu.degree}
                                                onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                                                className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted"
                                                placeholder="e.g. Master of Science"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Major / Field of Study</label>
                                        <div className="relative group/input">
                                            <BookOpen className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within/input:text-gamma-500 transition-colors" />
                                            <input
                                                type="text"
                                                value={edu.field}
                                                onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
                                                className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted"
                                                placeholder="e.g. Artificial Intelligence"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Academic Start</label>
                                        <div className="relative group/input">
                                            <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within/input:text-gamma-500 transition-colors" />
                                            <input
                                                type="text"
                                                value={edu.startDate}
                                                onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                                                className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted"
                                                placeholder="2018"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Academic End</label>
                                        <div className="relative group/input">
                                            <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within/input:text-gamma-500 transition-colors" />
                                            <input
                                                type="text"
                                                value={edu.endDate}
                                                onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                                                className="w-full pl-14 pr-6 py-4 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all font-bold text-text-primary placeholder:text-text-muted"
                                                placeholder="2022"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-4 md:col-span-2 pt-4">
                                        <div className="flex justify-between items-end">
                                            <div className="space-y-1">
                                                <label className="text-[11px] font-black text-gamma-400 uppercase tracking-[0.2em] ml-2">Academic Highlights</label>
                                                <p className="text-[10px] text-text-muted italic ml-2">Awards, research, or relevant projects...</p>
                                            </div>
                                            <button
                                                onClick={() => handleOptimize(edu.id, edu.description)}
                                                disabled={isOptimizing === edu.id || !edu.description}
                                                className="flex items-center gap-2.5 px-6 py-3 bg-gamma-500/10 text-gamma-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gamma-500/20 transition-all disabled:opacity-50 border border-gamma-500/30 shadow-gamma"
                                            >
                                                {isOptimizing === edu.id ? (
                                                    <div className="w-3 h-3 border-2 border-gamma-500 border-t-transparent rounded-full animate-spin" />
                                                ) : (
                                                    <Sparkles className="w-3.5 h-3.5" />
                                                )}
                                                {edu.description ? 'AI Refinement' : 'Polish Notes'}
                                            </button>
                                        </div>
                                        <textarea
                                            value={edu.description}
                                            onChange={(e) => updateEducation(edu.id, { description: e.target.value })}
                                            rows={4}
                                            className="w-full px-8 py-6 bg-dark-hover border border-border-default rounded-2xl focus:bg-dark-card focus:ring-2 focus:ring-gamma-500/50 focus:border-gamma-500 outline-none transition-all resize-none text-text-primary font-medium leading-relaxed placeholder:text-text-muted"
                                            placeholder="Outline your academic excellence or let AI polish your notes..."
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>

                {(resumeData.education || []).length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20 glass-card rounded-3xl border-2 border-dashed border-gamma-500/20"
                    >
                        <GraduationCap className="w-16 h-16 text-gamma-500/30 mx-auto mb-4" />
                        <p className="text-text-muted font-black uppercase tracking-widest text-xs">No entries yet</p>
                        <button
                            onClick={() => addEducation({ school: '', degree: '', field: '', startDate: '', endDate: '', description: '', current: false })}
                            className="mt-6 px-8 py-3 bg-gamma-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gamma-600 transition-all shadow-gamma"
                        >
                            Add Your First Qualification
                        </button>
                    </motion.div>
                )}

                {sectionConfig && (
                    <div className="flex justify-center pt-6">
                        <button
                            onClick={() => addEducation({ school: '', degree: '', field: '', startDate: '', endDate: '', description: '', current: false })}
                            className="flex items-center gap-2 text-xs font-bold text-gamma-500 hover:text-gamma-400 uppercase tracking-widest transition-colors"
                        >
                            <Plus className="w-4 h-4" /> Add New Qualification
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EducationForm;
