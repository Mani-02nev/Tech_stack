import { useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import { FolderCode, Plus, Trash2, Sparkles, Code2, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { aiService } from '../../services/aiService';

const ProjectForm = ({ sectionConfig, onToggleItem }: { sectionConfig?: any, onToggleItem?: (id: string) => void }) => {
    const { resumeData, addProject, updateProject, removeProject } = useResumeStore();
    const [isGenerating, setIsGenerating] = useState<string | null>(null);

    const handleAdd = () => {
        addProject({
            name: '',
            description: [''],
            link: '',
            technologies: [],
        });
    };

    const handleAiGenerate = async (projId: string, name: string) => {
        if (!name) {
            alert("Please enter project name first!");
            return;
        }
        setIsGenerating(projId);
        try {
            const result = await aiService.generateProjectDescription(name, []);
            updateProject(projId, { description: result });
        } catch (error) {
            console.error("AI Generation failed:", error);
        } finally {
            setIsGenerating(null);
        }
    };

    const updateBullet = (projId: string, index: number, value: string) => {
        const proj = resumeData.projects.find(p => p.id === projId);
        if (proj) {
            const newDesc = [...proj.description];
            newDesc[index] = value;
            updateProject(projId, { description: newDesc });
        }
    };

    const addBullet = (projId: string) => {
        const proj = resumeData.projects.find(p => p.id === projId);
        if (proj) {
            updateProject(projId, { description: [...proj.description, ''] });
        }
    };

    const removeBullet = (projId: string, index: number) => {
        const proj = resumeData.projects.find(p => p.id === projId);
        if (proj && proj.description.length > 1) {
            const newDesc = proj.description.filter((_, i) => i !== index);
            updateProject(projId, { description: newDesc });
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
                <div className="flex items-center justify-between bg-white/50 backdrop-blur-sm p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                    <div>
                        <h3 className="text-2xl font-black text-slate-950 flex items-center gap-3 tracking-tight uppercase">
                            <FolderCode className="w-6 h-6 text-primary-600" />
                            Portfolio / Projects
                        </h3>
                        <p className="text-sm text-slate-400 font-medium mt-1">Showcase your technical prowess and creativity.</p>
                    </div>
                    <button
                        onClick={handleAdd}
                        className="flex items-center gap-2.5 px-6 py-3 bg-slate-950 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-primary-600 transition-all shadow-xl active:scale-95 group"
                    >
                        <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                        New Project
                    </button>
                </div>
            )}

            <div className="space-y-12">
                <AnimatePresence>
                    {(resumeData.projects || []).map((proj, idx) => {
                        const visible = isVisible(proj.id);
                        return (
                            <motion.div
                                key={proj.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: visible ? 1 : 0.4, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: idx * 0.1 }}
                                className={`relative p-8 bg-white rounded-[2.5rem] border shadow-[0_20px_50px_rgba(0,0,0,0.04)] group ring-1 ring-slate-50 transition-all ${visible ? 'border-slate-100' : 'border-dashed border-slate-300 bg-slate-50'}`}
                            >
                                {/* Page Visibility Toggle */}
                                {sectionConfig && onToggleItem && (
                                    <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={visible}
                                            onChange={() => onToggleItem(proj.id)}
                                            className="w-5 h-5 rounded border-slate-300 text-gamma-500 focus:ring-gamma-500 cursor-pointer"
                                        />
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                            {visible ? 'Show on Page' : 'Hidden'}
                                        </span>
                                    </div>
                                )}

                                <button
                                    onClick={() => removeProject(proj.id)}
                                    className="absolute -top-3 -right-3 p-3 bg-white text-rose-500 rounded-2xl shadow-2xl border border-rose-50 hover:bg-rose-50 opacity-0 group-hover:opacity-100 transition-all z-10 active:scale-90"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 pt-4">
                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">App / Project Name</label>
                                        <div className="relative group/input">
                                            <Code2 className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within/input:text-primary-500 transition-colors" />
                                            <input
                                                type="text"
                                                value={proj.name}
                                                onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                                                className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                                                placeholder="e.g. Cobra AI"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2.5">
                                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Live Demo / Repository</label>
                                        <div className="relative group/input">
                                            <Globe className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within/input:text-primary-500 transition-colors" />
                                            <input
                                                type="url"
                                                value={proj.link}
                                                onChange={(e) => updateProject(proj.id, { link: e.target.value })}
                                                className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none transition-all font-bold text-slate-800"
                                                placeholder="https://github.com/..."
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex items-center justify-between px-2">
                                        <div>
                                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Key Features & Success</label>
                                            <p className="text-[10px] text-slate-400 italic">What makes this project special?</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <button
                                                onClick={() => handleAiGenerate(proj.id, proj.name)}
                                                disabled={isGenerating === proj.id || !proj.name}
                                                className="flex items-center gap-2 px-6 py-3 bg-indigo-50 text-indigo-700 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all disabled:opacity-50 ring-1 ring-indigo-100 shadow-sm"
                                            >
                                                <Sparkles className={`w-3.5 h-3.5 ${isGenerating === proj.id ? 'animate-spin' : ''}`} />
                                                {isGenerating === proj.id ? 'Thinking...' : 'AI Storyteller'}
                                            </button>
                                            <button
                                                onClick={() => addBullet(proj.id)}
                                                className="flex items-center gap-2 px-6 py-3 bg-primary-50 text-primary-700 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-primary-100 transition-all shadow-sm ring-1 ring-primary-100"
                                            >
                                                <Plus className="w-3.5 h-3.5" />
                                                Add Feature
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        {proj.description.map((bullet, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="flex gap-4 group/bullet"
                                            >
                                                <div className="flex-1 relative">
                                                    <textarea
                                                        value={bullet}
                                                        onChange={(e) => updateBullet(proj.id, idx, e.target.value)}
                                                        className="w-full px-8 py-6 bg-slate-50 border border-slate-100 rounded-3xl focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-400 outline-none min-h-[120px] text-slate-700 font-medium leading-relaxed shadow-sm transition-all"
                                                        placeholder="Describe a technical challenge or a major milestone..."
                                                    />
                                                </div>
                                                {proj.description.length > 1 && (
                                                    <button
                                                        onClick={() => removeBullet(proj.id, idx)}
                                                        className="pt-4 text-slate-200 hover:text-rose-500 opacity-0 group-hover/bullet:opacity-100 transition-all active:scale-90"
                                                    >
                                                        <Trash2 className="w-5 h-5" />
                                                    </button>
                                                )}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>

                {(resumeData.projects || []).length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-24 bg-slate-50/50 rounded-[3rem] border-2 border-dashed border-slate-200"
                    >
                        <FolderCode className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                        <p className="text-slate-400 font-black uppercase tracking-widest text-xs">No project logs yet</p>
                        <button
                            onClick={handleAdd}
                            className="mt-6 px-10 py-4 bg-white border border-slate-200 text-primary-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary-50 transition-all shadow-sm"
                        >
                            Initiate New Project
                        </button>
                    </motion.div>
                )}

                {sectionConfig && (
                    <div className="flex justify-center pt-6">
                        <button
                            onClick={handleAdd}
                            className="flex items-center gap-2 text-xs font-bold text-gamma-500 hover:text-gamma-600 uppercase tracking-widest"
                        >
                            <Plus className="w-4 h-4" /> Add New Project
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectForm;
