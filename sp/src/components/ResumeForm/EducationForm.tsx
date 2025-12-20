import { useResumeStore } from '../../store/resumeStore';
import { GraduationCap, Plus, Trash2, Sparkles, School, BookOpen, Calendar, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { aiService } from '../../services/aiService';
import { useState } from 'react';

const EducationForm = () => {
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

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-between bg-white/50 backdrop-blur-sm p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                <div>
                    <h3 className="text-2xl font-black text-slate-950 flex items-center gap-3 tracking-tight uppercase">
                        <GraduationCap className="w-6 h-6 text-primary-600" />
                        Academic Background
                    </h3>
                    <p className="text-sm text-slate-400 font-medium mt-1">Highlight your educational achievements and expertise.</p>
                </div>
                <button
                    onClick={() => addEducation({ school: '', degree: '', field: '', startDate: '', endDate: '', description: '', current: false })}
                    className="flex items-center gap-2.5 px-6 py-3 bg-slate-950 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-primary-600 transition-all shadow-xl active:scale-95 group"
                >
                    <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                    Add Education
                </button>
            </div>

            <div className="space-y-10">
                <AnimatePresence>
                    {(resumeData.education || []).map((edu, idx) => (
                        <motion.div
                            key={edu.id}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] group ring-1 ring-slate-50"
                        >
                            <button
                                onClick={() => removeEducation(edu.id)}
                                className="absolute -top-3 -right-3 p-3 bg-white text-rose-500 rounded-2xl shadow-2xl border border-rose-50 hover:bg-rose-50 opacity-0 group-hover:opacity-100 transition-all z-10 active:scale-90"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2.5 md:col-span-2">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Institution / University</label>
                                    <div className="relative group/input">
                                        <School className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within/input:text-primary-500 transition-colors" />
                                        <input
                                            type="text"
                                            value={edu.school}
                                            onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
                                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                                            placeholder="e.g. Oxford University"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2.5">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Degree / Qualification</label>
                                    <div className="relative group/input">
                                        <Award className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within/input:text-primary-500 transition-colors" />
                                        <input
                                            type="text"
                                            value={edu.degree}
                                            onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                                            placeholder="e.g. Master of Science"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2.5">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Major / Field of Study</label>
                                    <div className="relative group/input">
                                        <BookOpen className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within/input:text-primary-500 transition-colors" />
                                        <input
                                            type="text"
                                            value={edu.field}
                                            onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
                                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                                            placeholder="e.g. Artificial Intelligence"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2.5">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Academic Start</label>
                                    <div className="relative group/input">
                                        <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within/input:text-primary-500 transition-colors" />
                                        <input
                                            type="text"
                                            value={edu.startDate}
                                            onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                                            placeholder="2018"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2.5">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Academic End</label>
                                    <div className="relative group/input">
                                        <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within/input:text-primary-500 transition-colors" />
                                        <input
                                            type="text"
                                            value={edu.endDate}
                                            onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                                            placeholder="2022"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4 md:col-span-2 pt-4">
                                    <div className="flex justify-between items-end">
                                        <div className="space-y-1">
                                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Academic Highlights</label>
                                            <p className="text-[10px] text-slate-400 italic ml-2">Awards, research, or relevant projects...</p>
                                        </div>
                                        <button
                                            onClick={() => handleOptimize(edu.id, edu.description)}
                                            disabled={isOptimizing === edu.id || !edu.description}
                                            className="flex items-center gap-2.5 px-6 py-3 bg-indigo-50 text-indigo-700 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all disabled:opacity-50 ring-1 ring-indigo-100 shadow-sm"
                                        >
                                            {isOptimizing === edu.id ? (
                                                <div className="w-3 h-3 border-2 border-indigo-700 border-t-transparent rounded-full animate-spin" />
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
                                        className="w-full px-8 py-6 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all resize-none text-slate-700 font-medium leading-relaxed shadow-inner"
                                        placeholder="Outline your academic excellence or let AI polish your notes..."
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {(resumeData.education || []).length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20 bg-slate-50/50 rounded-[3rem] border-2 border-dashed border-slate-200"
                    >
                        <GraduationCap className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                        <p className="text-slate-400 font-black uppercase tracking-widest text-xs">No entries yet</p>
                        <button
                            onClick={() => addEducation({ school: '', degree: '', field: '', startDate: '', endDate: '', description: '', current: false })}
                            className="mt-6 px-8 py-3 bg-white border border-slate-200 text-primary-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary-50 transition-all shadow-sm"
                        >
                            Add Your First Qualification
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default EducationForm;
